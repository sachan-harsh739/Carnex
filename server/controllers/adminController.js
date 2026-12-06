import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { dealerApplications, dealerDocuments, dealers, faqs, supportTickets, users } from "../models/schema";
import { requireStaff } from "../middleware/auth";
import { audit } from "../services/auditService";
import { issueResetToken } from "../services/otpService";
import { notify } from "../services/notifyService";
import { randomToken } from "../utils/crypto";
import { badRequest, clientIp, conflict, notFound, ok, readJson } from "../utils/http";
import { hashPassword } from "../utils/password";
import { readUpload } from "../utils/upload";
import { faqSchema } from "@/shared/validators";

const requireAdmin = () => requireStaff(["admin"]);

/** "Hiranandani Hyundai" → "HiXXXXXI" (shown to buyers until they book). */
export function maskDealerName(name) {
  const letters = name.replace(/[^A-Za-z]/g, "");
  if (letters.length < 3) return "DeXXXXXR";
  return `${letters[0].toUpperCase()}${letters[1].toLowerCase()}XXXXX${letters[letters.length - 1].toUpperCase()}`;
}

/* GET /api/admin/applications */
export async function listApplications() {
  await requireAdmin();
  const db = getDb();
  const apps = await db.query.dealerApplications.findMany({ orderBy: [desc(dealerApplications.createdAt)], with: { documents: true }, limit: 200 });
  return ok({
    items: apps.map((a) => ({
      id: a.id,
      referenceCode: a.referenceCode,
      legalName: a.legalName,
      gstin: a.gstin,
      pincode: a.pincode,
      ownerName: a.ownerName,
      ownerPan: a.ownerPan,
      email: a.email,
      mobile: a.mobile,
      brands: a.brands,
      status: a.status,
      reviewNote: a.reviewNote,
      createdAt: a.createdAt,
      documents: a.documents.map((d) => ({ id: d.id, docType: d.docType, originalName: d.originalName, sizeBytes: d.sizeBytes })),
    })),
  });
}

/* PATCH /api/admin/applications/:id  { action: review|approve|reject, note } */
export async function reviewApplication(request, { params }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const { action, note } = z
    .object({ action: z.enum(["review", "approve", "reject"]), note: z.string().trim().max(500).optional().default("") })
    .parse(await readJson(request));
  const db = getDb();
  const app = await db.query.dealerApplications.findFirst({ where: eq(dealerApplications.id, Number(id)) });
  if (!app) throw notFound("Application not found.");
  if (app.status === "approved" || app.status === "rejected") throw badRequest("This application has already been decided.");
  const ip = clientIp(request, getEnv().TRUST_PROXY);

  if (action === "review") {
    await db.update(dealerApplications).set({ status: "under_review" }).where(eq(dealerApplications.id, app.id));
    return ok({ status: "under_review" });
  }

  if (action === "reject") {
    if (!note) throw badRequest("Add a note explaining why, so the dealer can fix it.", { fields: { note: "Required" } });
    await db.update(dealerApplications).set({ status: "rejected", reviewNote: note, reviewedBy: admin.id, reviewedAt: new Date() }).where(eq(dealerApplications.id, app.id));
    await audit("admin.application_rejected", { userId: admin.id, ip, meta: { ref: app.referenceCode } });
    await notify({ to: app.email, subject: `Update on your CARNEX application ${app.referenceCode}`, text: `Hi ${app.ownerName},\n\nWe couldn’t approve your application yet: ${note}\n\nYou can reply to this email or apply again with updated documents.` });
    return ok({ status: "rejected" });
  }

  // Approve: create the dealership and its owner account in one transaction.
  if (await db.query.users.findFirst({ where: eq(users.email, app.email) })) {
    throw conflict("A CARNEX account already uses this work email. Ask the dealer for a different email.");
  }
  if (await db.query.dealers.findFirst({ where: eq(dealers.gstin, app.gstin) })) throw conflict("A dealer with this GSTIN already exists.");

  let ownerId;
  await db.transaction(async (tx) => {
    const [d] = await tx.insert(dealers).values({
      applicationId: app.id,
      legalName: app.legalName,
      maskedName: maskDealerName(app.legalName),
      gstin: app.gstin,
      pincode: app.pincode,
      ownerName: app.ownerName,
      email: app.email,
      mobile: app.mobile,
      brands: app.brands,
    });
    const [u] = await tx.insert(users).values({
      email: app.email,
      // Unusable until the owner sets a password from the emailed link.
      passwordHash: await hashPassword(randomToken(32)),
      fullName: app.ownerName,
      mobile: app.mobile,
      pincode: app.pincode,
      role: "dealer_owner",
      dealerId: d.insertId,
    });
    ownerId = u.insertId;
    await tx.update(dealerApplications).set({ status: "approved", reviewNote: note || null, reviewedBy: admin.id, reviewedAt: new Date() }).where(eq(dealerApplications.id, app.id));
  });

  const owner = await db.query.users.findFirst({ where: eq(users.id, ownerId) });
  const token = await issueResetToken(owner, 72 * 60);
  const link = `${getEnv().APP_URL}/reset-password?token=${encodeURIComponent(token)}&welcome=1`;
  await notify({
    to: app.email,
    subject: "You’re verified on CARNEX · set your password",
    text: `Hi ${app.ownerName},\n\n${app.legalName} is now a verified CARNEX dealer partner.\nSet your password here (valid for 72 hours): ${link}\n\nOn first login you’ll set up an authenticator app for two-step verification.`,
  });
  await audit("admin.application_approved", { userId: admin.id, ip, meta: { ref: app.referenceCode } });
  return ok({ status: "approved" });
}

/* GET /api/admin/documents/:id – streams a private dealer document */
export async function downloadDocument(_request, { params }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const doc = await getDb().query.dealerDocuments.findFirst({ where: eq(dealerDocuments.id, Number(id)) });
  if (!doc) throw notFound("Document not found.");
  const bytes = await readUpload(doc.storedName);
  await audit("admin.document_viewed", { userId: admin.id, meta: { documentId: doc.id } });
  return new Response(bytes, {
    headers: {
      "Content-Type": doc.mimeType,
      "Content-Disposition": `inline; filename="${doc.originalName.replace(/"/g, "")}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

/* ---------------------------------------------------------------- FAQs */

export async function adminListFaqs() {
  await requireAdmin();
  const rows = await getDb().select().from(faqs).orderBy(asc(faqs.category), asc(faqs.sortOrder), asc(faqs.id));
  return ok({ items: rows });
}

export async function adminCreateFaq(request) {
  await requireAdmin();
  const data = faqSchema.parse(await readJson(request));
  const [res] = await getDb().insert(faqs).values(data);
  return ok({ id: res.insertId }, { status: 201 });
}

export async function adminUpdateFaq(request, { params }) {
  await requireAdmin();
  const { id } = await params;
  const data = faqSchema.partial().parse(await readJson(request));
  const [res] = await getDb().update(faqs).set(data).where(eq(faqs.id, Number(id)));
  if (!res.affectedRows) throw notFound("FAQ not found.");
  return ok({ id: Number(id) });
}

export async function adminDeleteFaq(_request, { params }) {
  await requireAdmin();
  const { id } = await params;
  const [res] = await getDb().delete(faqs).where(eq(faqs.id, Number(id)));
  if (!res.affectedRows) throw notFound("FAQ not found.");
  return ok({ deleted: true });
}

/* ------------------------------------------------------------- Tickets */

export async function adminListTickets() {
  await requireAdmin();
  const rows = await getDb().select().from(supportTickets).orderBy(desc(supportTickets.createdAt)).limit(200);
  return ok({ items: rows });
}

export async function adminUpdateTicket(request, { params }) {
  await requireAdmin();
  const { id } = await params;
  const { status } = z.object({ status: z.enum(["open", "in_progress", "resolved", "closed"]) }).parse(await readJson(request));
  const [res] = await getDb().update(supportTickets).set({ status }).where(eq(supportTickets.id, Number(id)));
  if (!res.affectedRows) throw notFound("Ticket not found.");
  return ok({ id: Number(id), status });
}
