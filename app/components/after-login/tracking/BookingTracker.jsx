"use client";

/*
 * BookingTracker — "Your Creta is on its way" (design screen C5).
 *
 * Left: an 8-step timeline of the booking. Right: dealer card, delivery-day
 * checklist and cancellation note.
 *
 * State:
 *   view     – "hidden" (within 24h of payment: dealer name masked) or
 *              "shown" (after 24h: dealer details unlocked). Preview toggle.
 *   chatOpen – is the dealer chat drawer open?
 *   messages – chat messages (sending adds to this list; nothing is sent anywhere)
 *   docName  – name of the address-proof file picked (preview only, not uploaded)
 */

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { Check, Lock } from "lucide-react";
import { PreviewToggle } from "../PreviewToggle";
import { ChatDrawer } from "../chat/ChatDrawer";
import { AL } from "@/app/data/after-login/routes";
import { DEALER_MASK, DELIVERY_CHECKLIST, TRACKING_CHAT_SEED, TRACKING_STEPS } from "@/app/data/after-login/booking";

const VIEWS = [
  { id: "hidden", label: "Within 24h of payment" },
  { id: "shown", label: "After 24h · details unlocked" },
];

/* The circle on the left of each timeline step. */
function StepDot({ state }) {
  if (state === "done")
    return (
      <span className="flex size-8 flex-none items-center justify-center rounded-full bg-navy">
        <Check className="size-4 text-white" strokeWidth={3} aria-hidden="true" />
      </span>
    );
  if (state === "current") return <span className="size-8 flex-none rounded-full border-4 border-peach bg-brand" />;
  return <span className="size-8 flex-none rounded-full border-2 border-slate-300 bg-white" />;
}

export function BookingTracker() {
  const [view, setView] = useState("hidden");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(TRACKING_CHAT_SEED);
  const [docName, setDocName] = useState("");
  const fileRef = useRef(null);

  const hidden = view === "hidden";
  const dealerName = hidden ? DEALER_MASK : "[Dealership name]";
  const closeChat = useCallback(() => setChatOpen(false), []);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] text-slate-600">Booking #BK-10392 · {dealerName}</span>
          <h1 className="m-0 font-display text-[28px] font-bold sm:text-[34px]">Your Creta is on its way</h1>
        </div>
        <span className="rounded-full bg-blue-100 px-4 py-2.5 text-sm font-bold text-blue-900">Confirmed · delivery 2 Dec</span>
      </div>
      <PreviewToggle label="PREVIEW STATE" options={VIEWS} value={view} onChange={setView} />

      <div className="flex flex-wrap items-start gap-6">
        {/* ---------- Timeline ---------- */}
        <section aria-label="Progress" className="min-w-0 flex-[999_1_640px] rounded-2xl bg-white p-5 sm:p-7">
          <h2 className="m-0 mb-5 text-xl font-bold">Progress</h2>
          <ol className="m-0 flex list-none flex-col p-0">
            {TRACKING_STEPS.map((step, i) => {
              const last = i === TRACKING_STEPS.length - 1;
              // The line under a dot is navy when the NEXT step is also done.
              const lineDone = step.state === "done" && TRACKING_STEPS[i + 1]?.state === "done";
              return (
                <li key={step.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <StepDot state={step.state} />
                    {!last && <span className={`min-h-7 w-0.5 flex-1 ${lineDone ? "bg-navy" : "bg-slate-300"}`} />}
                  </div>
                  <div className={`flex min-w-0 flex-col ${step.state === "current" ? "gap-2" : "gap-0.5"} ${last ? "" : "pb-5"}`}>
                    <b className={step.state === "todo" ? "text-slate-600" : ""}>
                      {step.title}
                      {step.state === "current" && <span className="text-sm font-semibold text-brand-dark"> · in progress</span>}
                    </b>
                    <span className="text-sm text-slate-600">
                      {step.text}
                      {step.link === "allocation" && (
                        <Link href={AL.allocationLetter} className="font-semibold text-navy">
                          View allocation letter
                        </Link>
                      )}
                    </span>
                    {step.docs && (
                      <>
                        <div className="flex flex-wrap gap-2">
                          {step.docs.map((d) => (
                            <span key={d.t} className={`rounded-lg px-2.5 py-1.5 text-[13px] ${d.pending && !docName ? "border border-orange-200 bg-cream" : "bg-slate-100"}`}>
                              {d.pending && docName ? `✓ Address proof · ${docName}` : d.t}
                            </span>
                          ))}
                        </div>
                        {/* Hidden file input opened by the button. The file is NOT uploaded — we only show its name. */}
                        <input ref={fileRef} type="file" accept="image/*,.pdf" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => setDocName(e.target.files?.[0]?.name || "")} />
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="flex min-h-11 cursor-pointer items-center self-start rounded-[10px] border-0 bg-navy px-[18px] text-sm font-semibold text-white hover:bg-navy-raised"
                        >
                          {docName ? "Replace address proof" : "Upload address proof"}
                        </button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ---------- Sidebar ---------- */}
        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-[22px]">
            <span className="text-xs font-bold tracking-[1px] text-slate-600">YOUR DEALER</span>
            {hidden ? (
              <>
                <b className="font-display text-[19px] tracking-[1px]">{DEALER_MASK}</b>
                <div className="flex items-start gap-2.5 rounded-xl border border-orange-200 bg-cream px-3.5 py-3 text-[13px] leading-normal text-rust">
                  <Lock className="mt-px size-[18px] flex-none" strokeWidth={2} aria-hidden="true" />
                  <span>
                    <b>Full details unlock in 14h 20m</b>
                    <br />
                    Name, sales contact and phone appear once your 24-hour free-cancellation window ends (15 Nov, 11:40 AM).
                  </span>
                </div>
                <div role="progressbar" aria-label="Refund window elapsed" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[40%] bg-brand" />
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <b className="text-[17px]">[Dealership name]</b>
                  <span className="rounded-full bg-blue-100 px-2 py-[3px] text-xs font-bold text-blue-900">Unlocked</span>
                </div>
                <span className="text-sm text-slate-600">Sales: [contact name] · [phone number]</span>
                {/* Real phone/WhatsApp links get filled in once the dealer data comes from the API. */}
                <div className="flex gap-2">
                  <span className="flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-slate-300 text-sm font-semibold">Call</span>
                  <span className="flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-slate-300 text-sm font-semibold">WhatsApp</span>
                </div>
              </>
            )}
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border border-slate-300 bg-white text-sm font-semibold text-navy hover:border-navy"
            >
              Chat with dealer on CARNEX
            </button>
          </div>

          <div className="flex flex-col gap-2.5 rounded-2xl bg-navy p-[22px] text-white">
            <b className="text-base">Delivery-day checklist</b>
            <ul className="m-0 flex flex-col gap-1.5 pl-[18px] text-sm leading-normal text-slate-300">
              {DELIVERY_CHECKLIST.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <Link href={AL.ticket} className="self-start text-sm font-semibold text-white hover:text-brand-soft">
              Something’s different? Report before you sign
            </Link>
          </div>

          <div className="flex flex-col gap-1 px-1 text-sm">
            <Link href={AL.support} className="self-start font-semibold">
              Open a support ticket
            </Link>
            <span className="text-slate-600">
              {hidden
                ? "CARNEX is holding your ₹25,000 till 15 Nov, 11:40 AM. Cancel before then for a full refund."
                : "Refund window closed on 15 Nov. Your ₹25,000 has been released to the dealer and is non-refundable."}
            </span>
          </div>
        </aside>
      </div>

      {chatOpen && (
        <ChatDrawer
          title={hidden ? DEALER_MASK : "[Dealership name] · Hyundai"}
          initials={hidden ? "Hi" : "D"}
          subtitle="BK-10392 · Creta SX(O) Turbo DCT"
          authorName={hidden ? DEALER_MASK : "Dealer"}
          unlocked={!hidden}
          notice={
            hidden
              ? "Phone numbers, emails and addresses stay hidden until 24 hours after your payment. Chats are monitored by CARNEX and can’t be deleted."
              : "Contact details are unlocked. Links, UPI IDs and off-platform deals are still blocked. Chats are monitored by CARNEX."
          }
          messages={messages}
          onSend={(text) => setMessages((cur) => [...cur, { me: true, text, at: "Just now" }])}
          onClose={closeChat}
        />
      )}
    </>
  );
}
