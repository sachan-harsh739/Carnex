/*
 * Shared logic for checking a new dealer's documents.
 * Used by both the Verify page (/admin/dealers/verify) and the documents
 * drawer on the Dealer directory, so the rules are written once.
 */

import { DOC_STATUS, dealerDocuments } from "@/app/data/admin";

/**
 * Build the document rows for one dealer.
 * @param {import("@/app/data/admin/types").PendingDealer} dealer
 * @param {Record<string, import("@/app/data/admin/types").DocStatus>} statuses current status per doc
 * @param {boolean} approved  dealer already verified (everything shows as Verified, no actions)
 */
export function buildDocRows(dealer, statuses, approved) {
  return dealerDocuments(dealer).map((doc) => {
    const s = approved ? "ok" : statuses[doc.k];
    const [status, sBg, sFg] = DOC_STATUS[s];
    return {
      ...doc,
      s,
      status,
      sBg,
      sFg,
      missing: s === "missing",
      review: s === "review",
      bd: s === "review" ? "#FED7AA" : "#E2E8F0",
      bg: s === "review" ? "#FFFBF5" : "#FFFFFF",
      canAct: s === "review" && !approved,
      // The trade certificate is checked automatically, so it can't be undone.
      canUndo: (s === "ok" || s === "rejected") && !approved && doc.k !== "trade",
    };
  });
}

/** Checks shown next to the preview ("Match with application"). */
export function matchChecks(dealer, doc, short = false) {
  const blue = ["#DBEAFE", "#1E3A8A"];
  const peach = ["#FFF7ED", "#9A3412"];
  if (short) {
    return [
      { t: "✓ Name matches " + dealer.legal, c: blue },
      doc.k === "loa" ? { t: "⚠ Confirm dealer code with " + dealer.brand, c: peach } : { t: "✓ Clear and readable", c: blue },
    ];
  }
  return [
    { t: "✓ Name matches legal entity: " + dealer.legal, c: blue },
    { t: doc.match2, c: blue },
    doc.warn ? { t: doc.warn, c: peach } : { t: "✓ File is clear and readable", c: blue },
  ];
}

/** Counts used by the approve bar. */
export function docSummary(rows, statuses) {
  const done = rows.filter((r) => r.s === "ok").length;
  const anyBad = Object.values(statuses).some((v) => v === "rejected" || v === "missing");
  return { done, left: rows.length - done, anyBad };
}
