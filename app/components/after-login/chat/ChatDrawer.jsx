"use client";

/*
 * ChatDrawer — the slide-in panel for chatting with a dealer on CARNEX.
 * Used on the dealer offers page and on the booking tracker.
 *
 * Props:
 *   title, subtitle, initials – shown in the navy header
 *   notice     – the orange "protected by CARNEX" text under the header
 *   messages   – [{ me: true/false, text, at }]
 *   authorName – how the dealer's name appears under their messages
 *   unlocked   – true once dealer details are unlocked (fewer things hidden)
 *   quickReplies – optional list of ready-made questions
 *   onSend(text) – the parent adds the message to its list
 *   onClose()
 *
 * Every message passes through scanText(), which swaps contact details for
 * a grey "hidden · phone number" label. The draft is checked too, so the
 * buyer sees a warning before sending.
 *
 * Accessibility: it's a modal dialog — Escape closes it and focus moves
 * into the message box when it opens.
 */

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { scanText } from "./chatFilter";

export function ChatDrawer({ title, subtitle, initials, notice, messages, authorName, unlocked = false, quickReplies = [], onSend, onClose, initialDraft = "" }) {
  const [draft, setDraft] = useState(initialDraft);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  // Focus the input when the drawer opens; close on Escape.
  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // stop the page behind from scrolling
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Keep the newest message in view.
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages.length]);

  function send() {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft("");
  }

  const draftScan = scanText(draft, unlocked);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-navy/45" onClick={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`Chat with ${title}`}
        onClick={(e) => e.stopPropagation()} // clicks inside shouldn't close it
        className="flex h-dvh w-[460px] max-w-full flex-col bg-white shadow-[-12px_0_32px_rgba(11,25,44,0.25)]"
      >
        <header className="flex items-center gap-3 bg-navy px-5 py-[18px] text-white">
          <span aria-hidden="true" className="flex size-10 flex-none items-center justify-center rounded-full bg-navy-line font-display font-bold text-brand-soft">
            {initials}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <b className="font-display text-lg tracking-[1px]">{title}</b>
            <span className="text-[13px] text-slate-300">{subtitle}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex size-10 cursor-pointer items-center justify-center rounded-[10px] border border-slate-700 bg-transparent text-white hover:bg-white/10"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="border-b border-orange-200 bg-cream px-5 py-3 text-[13px] leading-normal text-rust">{notice}</div>

        <div ref={logRef} role="log" aria-label="Messages" className="flex flex-1 flex-col gap-3 overflow-y-auto bg-slate-100 px-5 py-[18px]">
          {messages.length === 0 && <p className="m-auto text-center text-sm text-slate-600">No messages yet — ask the dealer anything about this offer.</p>}
          {messages.map((m, i) => {
            const r = scanText(m.text, unlocked);
            return (
              <div key={i} className={`flex max-w-[82%] flex-col gap-1 ${m.me ? "self-end items-end" : "self-start items-start"}`}>
                <div className={`rounded-[14px] border px-3.5 py-2.5 text-sm leading-normal ${m.me ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-navy"}`}>
                  {r.segs.map((g, j) =>
                    g.hidden ? (
                      <span key={j} className={`rounded-md px-1.5 py-px text-xs font-semibold ${m.me ? "bg-navy-line text-brand-soft" : "bg-slate-200 text-slate-600"}`}>
                        {g.t}
                      </span>
                    ) : (
                      <span key={j}>{g.t}</span>
                    )
                  )}
                </div>
                <span className="text-xs text-slate-600">
                  {m.me ? "You" : authorName} · {m.at}
                </span>
                {r.flagged && (
                  <span className="rounded-lg border border-orange-200 bg-cream px-2 py-1 text-xs font-semibold text-rust">
                    {m.me ? `Hidden from the dealer: ${r.kinds.join(", ")}` : `Hidden by CARNEX: ${r.kinds.join(", ")} · reported to CARNEX`}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 border-t border-slate-200 px-5 pb-[18px] pt-3.5">
          {quickReplies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setDraft(q)}
                  className="min-h-8 cursor-pointer rounded-full border border-slate-300 bg-white px-3 text-[13px] font-medium text-navy hover:border-navy"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          {draftScan.flagged && (
            <span role="status" className="rounded-lg border border-orange-200 bg-cream px-2.5 py-1.5 text-xs font-semibold text-rust">
              This will be hidden from the dealer: {draftScan.kinds.join(", ")}
            </span>
          )}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className="flex min-w-0 flex-1">
              <span className="sr-only">Message</span>
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about delivery, documents or the car"
                className="h-[46px] w-full min-w-0 rounded-[10px] border border-slate-300 px-3.5 text-sm font-medium outline-none focus:border-brand"
              />
            </label>
            <button type="submit" className="min-h-[46px] cursor-pointer rounded-[10px] border-0 bg-brand px-[18px] text-sm font-bold text-navy hover:bg-[#ff6a1f]">
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
