import "server-only";
import { and, eq, inArray, or } from "drizzle-orm";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { dealerApplications, dealerDocuments, dealers } from "../models/schema";
import { rateLimit } from "../middleware/rateLimit";
import { audit } from "../services/auditService";
import { notify } from "../services/notifyService";
import { referenceCode } from "../utils/crypto";
import { badRequest, clientIp, conflict, notFound, ok, readJson } from "../utils/http";
import { inspectUpload, removeUpload, storeUpload } from "../utils/upload";
import { dealerApplicationSchema, emailSchema } from "@/shared/validators";

const DOCS = [
  { field: "tradeCertificate", type: "trade_certificate", label: "Trade certificate" },
  { field: "gstRegistration", type: "gst_registration", label: "GST registration" },
  { field: "manufacturerLoa", type: "manufacturer_loa", label: "Manufacturer LOA" },
];

export const APPLICATION_STATUS_COPY = {
  submitted: { label: "Submitted", detail: "We’ve received your application and documents. A CARNEX reviewer will pick it up shortly." },
  under_review: { label: "Under review", detail: "Our team is checking your trade certificate, GST and manufacturer authorisation (usually 24–48 hours)." },
  approved: { label: "Approved", detail: "You’re verified. Check your work email for the link to set your password, then log in to the dealer portal." },
  rejected: { label: "Not approved", detail: "We couldn’t verify this application. See the note below or contact dealer support." },
};

/* POST /api/dealer-applications  (multipart/form-data) */
export async function submitApplication(request) {
  const ip = clientIp(request, getEnv().TRUST_PROXY);
  await rateLimit(`dealer-apply:${ip}`, { limit: 5, windowSec: 3600, message: "Too many applications from this network. Try again later." });

  let form;
  try {
    form = await request.formData();
  } catch {
    throw badRequest("Send the application as a form with documents attached.");
  }

  const data = dealerApplicationSchema.parse({
    legalName: form.get("legalName") ?? "",
    gstin: form.get("gstin") ?? "",
    pincode: form.get("pincode") ?? "",
    ownerName: form.get("ownerName") ?? "",
    ownerPan: form.get("ownerPan") ?? "",
    email: form.get("email") ?? "",
    mobile: form.get("mobile") ?? "",
    brands: form.getAll("brands").map(String),
    acceptTerms: form.get("acceptTerms") === "true",
  });

  // Validate every file before storing anything.
  const files = [];
  const fieldErrors = {};
  for (const doc of DOCS) {
    try {
      files.push({ ...doc, upload: await inspectUpload(form.get(doc.field), doc.label) });
    } catch (err) {
      fieldErrors[doc.field] = err.message;
    }
  }
  if (Object.keys(fieldErrors).length) throw badRequest("Please check the documents.", { code: "VALIDATION", fields: fieldErrors });

  const db = getDb();
  const dup = await db.query.dealerApplications.findFirst({
    where: and(eq(dealerApplications.gstin, data.gstin), inArray(dealerApplications.status, ["submitted", "under_review", "approved"])),
  });
  const existingDealer = await db.query.dealers.findFirst({ where: or(eq(dealers.gstin, data.gstin)) });
  if (dup || existingDealer) {
    throw conflict("An application for this GSTIN is already in progress or approved. Check its status instead.", { fields: { gstin: "Already applied" } });
  }

  const stored = [];
  try {
    for (const f of files) stored.push({ ...f, storedName: await storeUpload(f.upload) });
    const ref = referenceCode("DA");
    await db.transaction(async (tx) => {
      const [res] = await tx.insert(dealerApplications).values({
        referenceCode: ref,
        legalName: data.legalName,
        gstin: data.gstin,
        pincode: data.pincode,
        ownerName: data.ownerName,
        ownerPan: data.ownerPan,
        email: data.email,
        mobile: data.mobile,
        brands: data.brands,
        termsAcceptedAt: new Date(),
      });
      await tx.insert(dealerDocuments).values(
        stored.map((f) => ({
          applicationId: res.insertId,
          docType: f.type,
          originalName: f.upload.originalName,
          storedName: f.storedName,
          mimeType: f.upload.mime,
          sizeBytes: f.upload.size,
        }))
      );
    });
    await audit("dealer.application_submitted", { ip, meta: { ref } });
    await notify({
      to: data.email,
      subject: `CARNEX dealer application received · ${ref}`,
      text: `Hi ${data.ownerName},\n\nThanks for applying to join CARNEX with ${data.legalName}.\nYour reference is ${ref}. Track it any time at ${getEnv().APP_URL}/for-dealers/status using this reference and your work email.\n\nWe usually review applications within 24–48 hours.`,
    });
    return ok({ referenceCode: ref, status: "submitted" }, { status: 201 });
  } catch (err) {
    await Promise.all(stored.map((f) => removeUpload(f.storedName)));
    throw err;
  }
}

/* POST /api/dealer-applications/status  { reference, email } */
export async function applicationStatus(request) {
  const ip = clientIp(request, getEnv().TRUST_PROXY);
  await rateLimit(`dealer-status:${ip}`, { limit: 20, windowSec: 900 });
  const body = await readJson(request);
  const reference = String(body?.reference ?? "").trim().toUpperCase();
  const email = emailSchema.parse(body?.email);
  if (!/^DA-[A-Z0-9]{6}$/.test(reference)) throw badRequest("References look like DA-AB12CD.", { fields: { reference: "Invalid format" } });
  const app = await getDb().query.dealerApplications.findFirst({
    where: and(eq(dealerApplications.referenceCode, reference), eq(dealerApplications.email, email)),
  });
  if (!app) throw notFound("We couldn’t find an application with that reference and email.");
  return ok({
    referenceCode: app.referenceCode,
    legalName: app.legalName,
    status: app.status,
    ...APPLICATION_STATUS_COPY[app.status],
    note: app.status === "rejected" ? app.reviewNote : null,
    submittedAt: app.createdAt,
    reviewedAt: app.reviewedAt,
  });
}
