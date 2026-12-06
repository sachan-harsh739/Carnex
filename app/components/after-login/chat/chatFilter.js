/*
 * chatFilter — hides contact details in buyer ↔ dealer chats.
 *
 * Why: until 24 hours after payment, CARNEX keeps the dealer and buyer on
 * the platform. So phone numbers, emails, addresses, links and "let's deal
 * outside CARNEX" messages are replaced with a grey "hidden · …" label.
 *
 * Rules with `always: true` stay active even after details unlock
 * (links, UPI IDs and off-platform deals are never allowed).
 *
 * scanText(text, unlocked) returns:
 *   segs    – pieces of the message: { t, hidden, raw } (hidden pieces show a
 *             label in `t`; `raw` keeps the original words so the SENDER's
 *             own view — e.g. the dealer chat — can show them struck through)
 *   kinds   – which kinds of details were hidden, e.g. ["Phone number"]
 *   flagged – true if anything was hidden
 *
 * Note: in the real app this check must ALSO run on the server, because
 * anything done only in the browser can be bypassed.
 */

const RULES = [
  { id: "phone", label: "Phone number", re: /(\+?91[\s-]?)?[6-9](?:[\s-]?\d){9}\b/g, always: false },
  { id: "email", label: "Email", re: /[\w.+-]+@[\w-]+\.[a-z][\w.]*/gi, always: false },
  { id: "upi", label: "UPI / payment ID", re: /\b[\w.-]+@(ok\w+|ybl|paytm|upi|axl|ibl|apl)\b/gi, always: true },
  { id: "link", label: "Outside link", re: /(https?:\/\/\S+|www\.\S+|wa\.me\/\S+)/gi, always: true },
  { id: "address", label: "Address", re: /\b(sector|plot|shop|house|flat|tower|block)\s*(no\.?\s*)?\d+[\w-]*(\s*,?\s*(noida|greater noida))?/gi, always: false },
  { id: "contact", label: "Request to contact directly", re: /\b(whats\s?app me|call me|visit (my|our) showroom|meet me)\b/gi, always: false },
  { id: "offline", label: "Deal outside CARNEX", re: /\b(cash (deal|payment|discount)|pay (me |cash )?directly|pay (in )?cash|outside carnex|off the app)\b/gi, always: true },
];

export function scanText(text, unlocked = false) {
  // 1. Find every match of every active rule.
  const hits = [];
  RULES.forEach((r) => {
    if (unlocked && !r.always) return;
    r.re.lastIndex = 0;
    let m;
    while ((m = r.re.exec(text))) {
      hits.push({ s: m.index, e: m.index + m[0].length, label: r.label });
      if (!m[0].length) r.re.lastIndex++;
    }
  });

  // 2. Sort by position and drop overlaps; join neighbouring hits of the same kind
  //    (e.g. "Sector 63 plot 14" becomes one hidden piece, not two).
  hits.sort((a, b) => a.s - b.s || b.e - a.e);
  const keep = [];
  let end = -1;
  hits.forEach((h) => {
    const last = keep[keep.length - 1];
    if (last && h.label === last.label && h.s <= last.e + 2 && /^[\s,]*$/.test(text.slice(last.e, Math.max(h.s, last.e)))) {
      last.e = Math.max(last.e, h.e);
      end = last.e;
      return;
    }
    if (h.s >= end) {
      keep.push({ ...h });
      end = h.e;
    }
  });

  // 3. Cut the text into normal and hidden pieces.
  const segs = [];
  let pos = 0;
  keep.forEach((h) => {
    if (h.s > pos) segs.push({ t: text.slice(pos, h.s), hidden: false });
    segs.push({ t: "hidden · " + h.label.toLowerCase(), hidden: true, raw: text.slice(h.s, h.e) });
    pos = h.e;
  });
  if (pos < text.length) segs.push({ t: text.slice(pos), hidden: false });

  const kinds = [...new Set(keep.map((h) => h.label))];
  return { segs, kinds, flagged: keep.length > 0 };
}
