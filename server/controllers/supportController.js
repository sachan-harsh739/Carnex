import "server-only";
import { and, asc, desc, eq, like, or, sql } from "drizzle-orm";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { FAQ_CATEGORIES, faqs, supportTickets } from "../models/schema";
import { getBuyer, requireBuyer } from "../middleware/auth";
import { rateLimit } from "../middleware/rateLimit";
import { notify } from "../services/notifyService";
import { referenceCode } from "../utils/crypto";
import { clientIp, ok, readJson } from "../utils/http";
import { supportTicketSchema } from "@/shared/validators";

const likeEscape = (s) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

/** Published FAQs, optionally filtered by category and/or search text. */
export async function listFaqs({ q = "", category = "", popular = false } = {}) {
  const conds = [eq(faqs.isPublished, true)];
  if (FAQ_CATEGORIES.includes(category)) conds.push(eq(faqs.category, category));
  if (popular) conds.push(eq(faqs.isPopular, true));
  const term = q.trim().slice(0, 80);
  if (term) {
    const t = `%${likeEscape(term)}%`;
    conds.push(or(like(faqs.question, t), like(faqs.answer, t)));
  }
  const rows = await getDb()
    .select({ id: faqs.id, category: faqs.category, question: faqs.question, answer: faqs.answer, isPopular: faqs.isPopular })
    .from(faqs)
    .where(and(...conds))
    .orderBy(asc(faqs.sortOrder), asc(faqs.id))
    .limit(100);
  return rows;
}

export async function faqCategoryCounts() {
  const rows = await getDb()
    .select({ category: faqs.category, count: sql`COUNT(*)`.mapWith(Number) })
    .from(faqs)
    .where(eq(faqs.isPublished, true))
    .groupBy(faqs.category);
  return Object.fromEntries(rows.map((r) => [r.category, r.count]));
}

/* GET /api/faqs?q=&category=&popular=1 */
export async function getFaqs(request) {
  const sp = request.nextUrl.searchParams;
  const [items, counts] = await Promise.all([
    listFaqs({ q: sp.get("q") ?? "", category: sp.get("category") ?? "", popular: sp.get("popular") === "1" }),
    faqCategoryCounts(),
  ]);
  return ok({ items, counts });
}

/* POST /api/support/tickets */
export async function createTicket(request) {
  const ip = clientIp(request, getEnv().TRUST_PROXY);
  await rateLimit(`ticket:${ip}`, { limit: 8, windowSec: 3600, message: "You’ve sent several requests already. We’ll reply soon — please wait before sending more." });
  const data = supportTicketSchema.parse(await readJson(request));
  const buyer = await getBuyer();
  const ref = referenceCode("TK");
  await getDb()
    .insert(supportTickets)
    .values({ ...data, bookingRef: data.bookingRef || null, referenceCode: ref, userId: buyer?.id ?? null });
  await notify({
    to: data.email,
    subject: `We’ve got your message · ${ref}`,
    text: `Hi ${data.name},\n\nThanks for contacting CARNEX support. Your ticket reference is ${ref}.\nWe reply within one working day.\n\nSubject: ${data.subject}`,
  });
  return ok({ referenceCode: ref, status: "open" }, { status: 201 });
}

/* GET /api/support/tickets – the logged-in buyer's tickets */
export async function myTickets() {
  const user = await requireBuyer();
  const rows = await getDb()
    .select({ referenceCode: supportTickets.referenceCode, subject: supportTickets.subject, status: supportTickets.status, type: supportTickets.type, createdAt: supportTickets.createdAt })
    .from(supportTickets)
    .where(eq(supportTickets.userId, user.id))
    .orderBy(desc(supportTickets.createdAt))
    .limit(50);
  return ok({ items: rows });
}
