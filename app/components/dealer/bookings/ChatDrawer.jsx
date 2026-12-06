"use client";

/*
 * ChatDrawer — the dealer's chat with one buyer.
 *
 * What it shows:
 *   - the rule strip (contact details hidden / allowed / read-only) and the
 *     dealer's policy-flag count (x/3),
 *   - the messages. In the DEALER's own messages, anything the filter hid
 *     from the buyer is shown struck through on dark red, with a note,
 *   - quick replies, a live warning while typing, and the reply box.
 *
 * The masking itself comes from the shared `scanText` (same rules as the
 * buyer side). In the real app this check must also run on the server.
 */

import { scanText } from "@/app/components/after-login/chat/chatFilter";
import { QUICK_REPLIES } from "@/app/data/dealer/bookings";
import { dbtn } from "../ui";
import { Drawer, DrawerClose } from "./Drawer";

/* Rule strip colours: closed = grey, unlocked = blue, otherwise peach. */
function chipColors(rules) {
  if (rules.closed) return ["#F1F5F9", "#475569"];
  if (rules.unlocked) return ["#DBEAFE", "#1E3A8A"];
  return ["#FFF7ED", "#9A3412"];
}

export function ChatDrawer({ thread, messages, flags, draft, onDraft, onSend, onClose }) {
  const { buyer, car, req, rules } = thread;
  const [chipBg, chipFg] = chipColors(rules);
  const ruleNote = rules.closed
    ? "This booking is closed."
    : rules.unlocked
      ? "Payment cleared the 24-hour window. Links, UPI IDs and off-platform deals are still blocked."
      : "Phone numbers, emails, addresses, links and offers to deal outside CARNEX are hidden from the buyer. Chats are monitored and can’t be deleted.";
  const flagColor = flags >= 3 ? "#B91C1C" : flags >= 2 ? "#C24100" : "#0B192C";
  const draftScan = draft ? scanText(draft, rules.unlocked) : { flagged: false, kinds: [] };

  return (
    <Drawer label={`Chat with ${buyer}`} onClose={onClose}>
      <header className="flex items-center gap-3 bg-navy px-5 py-[18px] text-white">
        <span aria-hidden="true" className="flex size-10 flex-none items-center justify-center rounded-full bg-navy-line font-display font-bold text-brand-soft">
          {buyer.replace("Buyer ", "").slice(0, 1)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <b className="font-display text-lg">{buyer}</b>
          <span className="truncate text-[13px] text-slate-300">
            {car} · {req}
          </span>
        </div>
        <DrawerClose onClick={onClose} label="Close chat" />
      </header>

      <div className="flex items-start gap-2.5 border-b border-slate-200 px-5 py-3 text-[13px] leading-normal" style={{ background: chipBg, color: chipFg }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="mt-px flex-none">
          <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />
        </svg>
        <span className="flex-1">
          <b>{rules.rule}.</b> {ruleNote}
        </span>
        <span className="flex-none font-bold" style={{ color: flagColor }}>
          Flags {flags}/3
        </span>
      </div>

      <div role="log" aria-label="Messages" className="flex flex-1 flex-col gap-3 overflow-y-auto bg-slate-100 px-5 py-[18px]">
        {messages.map((m, i) => {
          const mine = m.who === "me";
          const scan = mine ? scanText(m.text, rules.unlocked) : { segs: [{ t: m.text, hidden: false }], kinds: [], flagged: false };
          const align = mine ? "self-end" : "self-start";
          return (
            <div key={i} className={`flex max-w-[82%] flex-col gap-1 ${align}`}>
              <div className={`rounded-[14px] border px-3.5 py-2.5 text-sm leading-normal ${mine ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-navy"}`}>
                {scan.segs.map((g, j) =>
                  g.hidden ? (
                    <span key={j} className="rounded-md bg-[#7F1D1D] px-1.5 py-px text-red-200 line-through">
                      {g.raw}
                    </span>
                  ) : (
                    <span key={j}>{g.t}</span>
                  )
                )}
              </div>
              <span className={`text-xs text-slate-600 ${align}`}>
                {mine ? "You" : buyer} · {m.at}
              </span>
              {scan.flagged && (
                <span className={`rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-800 ${align}`}>
                  Hidden from buyer: {scan.kinds.join(", ")} · policy flag logged
                </span>
              )}
            </div>
          );
        })}
      </div>

      {rules.closed ? (
        <div className="border-t border-slate-200 bg-slate-50 px-5 py-4 text-[13px] text-slate-600">Booking closed · this chat is read-only. Admin keeps the full record.</div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend();
          }}
          className="flex flex-col gap-2.5 border-t border-slate-200 px-5 pb-[18px] pt-3.5"
        >
          <div className="flex flex-wrap gap-2">
            {QUICK_REPLIES.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => onDraft(label)}
                className="min-h-8 cursor-pointer rounded-full border border-slate-300 bg-white px-3 text-[13px] font-medium text-navy hover:border-navy"
              >
                {label}
              </button>
            ))}
          </div>
          {draftScan.flagged && (
            <div role="alert" className="rounded-[10px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] leading-snug text-red-800">
              <b>{draftScan.kinds.join(", ")}</b> will be hidden from the buyer and logged as a policy flag.
            </div>
          )}
          <div className="flex gap-2">
            <label className="flex min-w-0 flex-1">
              <span className="sr-only">Reply to buyer</span>
              <input
                type="text"
                value={draft}
                onChange={(e) => onDraft(e.target.value)}
                placeholder="Reply about stock, delivery or line items"
                className="h-[46px] min-w-0 flex-1 rounded-[10px] border border-slate-300 px-3.5 text-sm font-medium outline-none focus:border-navy"
              />
            </label>
            <button type="submit" className={`${dbtn.primary} min-h-[46px] px-[18px]`}>
              Send
            </button>
          </div>
        </form>
      )}
    </Drawer>
  );
}
