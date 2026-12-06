/*
 * Pure helpers for the 9-step booking tracker (no React here).
 *
 * A booking's `stage` is the index of its CURRENT step:
 *   0 STOCK · 1 PAYMENT · 2 ALLOCATION LETTER · 3 DELIVERY DATE · 4 DOCS & RTO
 *   5 DELIVERED · 6 PLATFORM FEE · 7 INVOICE & PHOTO · 8 ADMIN VERIFIED · 9 = closed
 * Steps before `stage` are done (blue), the step at `stage` is current
 * (peach, or red when the admin asked for a re-upload), later ones are grey.
 */

import { BOOKING_STEPS, PLATFORM_FEES } from "@/app/data/dealer/bookings";

const rupees = (n) => "₹" + (n || 25000).toLocaleString("en-IN");

/* Value + note shown inside step `i` for booking `k`. */
function stepText(k, i) {
  const done = k.stage > i;
  const cur = k.stage === i;
  const fee = PLATFORM_FEES[k.seg][0];
  switch (i) {
    case 0:
      return ["Confirmed", "VIN reserved"];
    case 1:
      return done ? ["Done · " + rupees(k.book), "Held by CARNEX 24h"] : ["Pending", "Buyer pays " + rupees(k.book)];
    case 2:
      return done ? ["Sent", "Buyer notified"] : cur ? ["Pending", "Due within 24h of payment"] : ["After payment", ""];
    case 3:
      return [k.del, done ? "Agreed with buyer" : "Planned"];
    case 4:
      return done ? ["Done", "Registration filed"] : cur ? ["In progress", "Docs from buyer"] : ["Later", ""];
    case 5:
      return done ? ["Delivered", "Handed over"] : cur ? ["Pending", "Mark after handover"] : ["Later", ""];
    case 6:
      return done ? ["Paid", fee] : cur ? ["Due · " + fee, "Pay to CARNEX"] : ["After delivery", ""];
    case 7:
      return done
        ? ["Uploaded", "Invoice + photo"]
        : cur
          ? [(k.inv ? 1 : 0) + (k.photo ? 1 : 0) + " of 2 uploaded", k.rejected ? "Re-upload asked" : "Invoice, handover photo"]
          : ["After fee", ""];
    default:
      return done ? ["Closed", "Booking closed"] : cur ? ["In review", "CARNEX admin"] : ["Last step", ""];
  }
}

/* All 9 steps of one booking, with colours. */
export function bookingSteps(k) {
  return BOOKING_STEPS.map((label, i) => {
    const done = k.stage > i;
    const cur = k.stage === i;
    const warn = cur && k.rejected && i === 7;
    const [value, note] = stepText(k, i);
    const tone = done
      ? { bg: "#DBEAFE", bd: "#BFDBFE", fg: "#1E3A8A" }
      : warn
        ? { bg: "#FEF2F2", bd: "#FECACA", fg: "#991B1B" }
        : cur
          ? { bg: "#FFF7ED", bd: "#FED7AA", fg: "#9A3412" }
          : { bg: "#F8FAFC", bd: "#E2E8F0", fg: "#475569" };
    return { label, value, note, ...tone };
  });
}

/*
 * Chat rules for a booking (or a stock check, which has no stage yet):
 *   before payment / within 24h of payment → contact details hidden
 *   later → contact sharing allowed (links, UPI and cash deals still blocked)
 *   closed → read-only
 */
export function chatRules(k) {
  if (!k) return null;
  if (k.stage === undefined) {
    return { stage: "Stock check pending", rule: "Contact details hidden", unlocked: false, closed: false };
  }
  const closed = k.stage >= 9;
  const early = k.stage <= 1;
  const hold = k.stage === 2;
  return {
    closed,
    unlocked: !early && !hold && !closed,
    stage: closed ? "Booking closed" : early ? "Before payment" : hold ? "Paid · within 24h" : "Details unlocked",
    rule: closed ? "Read-only" : early ? "Contact details hidden" : hold ? "Contact details hidden · unlocks in 14h" : "Contact sharing allowed",
  };
}
