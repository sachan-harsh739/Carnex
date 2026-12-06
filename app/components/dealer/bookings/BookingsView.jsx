"use client";

/*
 * BookingsView — Buyer bookings (D1).
 *
 * Three tabs:
 *   1. Stock confirmation – buyers who chose your offer; confirm within 24h.
 *   2. Booking tracking   – open bookings moving through the 9 steps.
 *   3. Closed             – bookings verified by CARNEX admin.
 * Plus two side panels: the buyer chat and the allocation letter.
 *
 * All state lives here so the tabs, counters, chat and allocation letter
 * stay in sync (e.g. confirming stock moves a buyer to "Booking tracking").
 *
 * API-ready: every handler below (confirm, decline, update, send…) is the
 * place to call the backend later. Today they only change local state.
 */

import Link from "next/link";
import { useCallback, useState } from "react";
import {
  CHAT_MESSAGES,
  EARLIER_CLOSED_THIS_MONTH,
  INITIAL_FLAGS,
  INITIAL_PENDING,
  INITIAL_PHOTOS,
  STOCK_CHECKS,
  TRACKED_BOOKINGS,
} from "@/app/data/dealer/bookings";
import { DEALER } from "@/app/data/dealer/routes";
import { scanText } from "@/app/components/after-login/chat/chatFilter";
import { DealerHeading, DealerMain, StatTile } from "../ui";
import { AllocationDrawer } from "./AllocationDrawer";
import { ChatDrawer } from "./ChatDrawer";
import { PendingCard } from "./PendingCard";
import { TrackCard } from "./TrackCard";
import { chatRules } from "./steps";

export function BookingsView() {
  const [tab, setTab] = useState("stock");
  const [pending, setPending] = useState(INITIAL_PENDING);
  const [track, setTrack] = useState(TRACKED_BOOKINGS);
  const [messages, setMessages] = useState(CHAT_MESSAGES);
  const [flags, setFlags] = useState(INITIAL_FLAGS);
  const [chatId, setChatId] = useState(null); // whose chat is open (null = closed)
  const [draft, setDraft] = useState("");
  const [letterId, setLetterId] = useState(null); // which booking's allocation letter is open
  const [photos, setPhotos] = useState(INITIAL_PHOTOS);

  const updateBooking = (id, patch) => setTrack((cur) => cur.map((k) => (k.id === id ? { ...k, ...patch } : k)));

  // Stock confirmed → the buyer moves to "Booking tracking" at the PAYMENT step.
  const confirm = (id) => {
    const p = STOCK_CHECKS[id];
    setPending((cur) => cur.filter((x) => x !== id));
    setTrack((cur) => [{ id, car: p.car, shape: p.shape, color: p.color, buyer: p.buyer, bk: p.req, price: p.price, book: p.book, stage: 1, del: p.del, seg: "suv" }, ...cur]);
    setTab("track");
  };
  const decline = (id) => setPending((cur) => cur.filter((x) => x !== id));

  const openChat = (id) => {
    setChatId(id);
    setDraft("");
  };
  const closeChat = useCallback(() => {
    setChatId(null);
    setDraft("");
  }, []);
  const closeLetter = useCallback(() => setLetterId(null), []);

  // Who the open chat is with, and which contact rules apply.
  const chatBooking = chatId ? track.find((k) => k.id === chatId) : null;
  const chatCheck = chatId && !chatBooking ? STOCK_CHECKS[chatId] : null;
  const thread = chatBooking
    ? { buyer: chatBooking.buyer, car: chatBooking.car.split(" · ")[0], req: chatBooking.bk, rules: chatRules(chatBooking) }
    : chatCheck
      ? { buyer: chatCheck.buyer, car: chatCheck.car.split(" · ")[0], req: chatCheck.req, rules: chatRules(chatCheck) }
      : null;

  const send = () => {
    const text = draft.trim();
    if (!text || !thread || thread.rules.closed) return;
    setMessages((cur) => ({ ...cur, [chatId]: [...(cur[chatId] || []), { who: "me", text, at: "Just now" }] }));
    if (scanText(text, thread.rules.unlocked).flagged) setFlags((f) => Math.min(3, f + 1)); // breaking the rules adds a policy flag
    setDraft("");
  };

  const letterBooking = letterId ? track.find((k) => k.id === letterId) : null;
  const letterPhotos = (letterBooking && photos[letterBooking.id]) || {};
  const togglePhoto = (key) => setPhotos((cur) => ({ ...cur, [letterId]: { ...(cur[letterId] || {}), [key]: !letterPhotos[key] } }));
  const sendLetter = () => {
    updateBooking(letterId, { stage: 3 }); // letter sent → next step is the delivery date
    setLetterId(null);
  };

  const open = track.filter((k) => k.stage < 9);
  const done = track.filter((k) => k.stage >= 9);
  const tabs = [
    { id: "stock", label: `Stock confirmation (${pending.length})` },
    { id: "track", label: `Booking tracking (${open.length})` },
    { id: "closed", label: `Closed (${done.length})` },
  ];
  const shown = tab === "closed" ? done : open;

  return (
    <DealerMain gap={22}>
      <DealerHeading
        title="Buyer bookings"
        sub="Confirm stock for buyers who chose your offer, then track every booking — payment, allocation letter, delivery date — until handover."
      />

      <Link
        href={DEALER.priceRound}
        className="flex flex-wrap items-center justify-between gap-3.5 rounded-[14px] bg-navy px-5 py-4 text-white no-underline hover:text-white"
      >
        <span className="flex flex-col gap-0.5">
          <b className="text-base">December price round opens in 2 days</b>
          <span className="text-sm text-slate-300">5 of your 6 offers are recommended to buyers. You can raise or lower prices until it closes.</span>
        </span>
        <span className="rounded-[10px] bg-brand px-[18px] py-3 text-sm font-bold text-navy">Open price round</span>
      </Link>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
        <StatTile variant="accent" label="Stock checks waiting" value={pending.length} size={30} className="!px-5 !py-[18px]" />
        <StatTile label="Buyers in progress" value={open.length} size={30} className="!px-5 !py-[18px]" />
        <StatTile label="Closed this month" value={done.length + EARLIER_CLOSED_THIS_MONTH} size={30} className="!px-5 !py-[18px]" />
        <StatTile label="Reliability score (90 days)" value="96%" size={30} className="!px-5 !py-[18px]" />
      </div>

      <div role="tablist" aria-label="Buyer booking views" className="flex flex-wrap gap-1.5 self-start rounded-xl bg-white p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-[42px] cursor-pointer rounded-lg border-0 px-4 text-sm font-semibold ${tab === t.id ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-slate-100"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "stock" ? (
        <div role="tabpanel" className="flex flex-col gap-3.5">
          <span className="text-sm text-slate-600">
            These buyers chose your offer. Confirm the exact car is in stock within <b>24 hours</b> — the buyer can pay only after you confirm.
          </span>
          {pending.length === 0 && <div className="rounded-[14px] bg-white p-7 text-center text-slate-600">All stock checks done. New ones appear here.</div>}
          {pending.map((id) => (
            <PendingCard key={id} p={STOCK_CHECKS[id]} onConfirm={() => confirm(id)} onDecline={() => decline(id)} onChat={() => openChat(id)} />
          ))}
        </div>
      ) : (
        <div role="tabpanel" className="flex flex-col gap-3.5">
          {shown.map((k) => (
            <TrackCard key={k.id} k={k} onUpdate={(patch) => updateBooking(k.id, patch)} onLetter={() => setLetterId(k.id)} onChat={() => openChat(k.id)} />
          ))}
        </div>
      )}

      <p className="m-0 text-[13px] text-slate-600">
        Buyer name and phone stay masked until 24 hours after payment. If the car isn’t available, mark “Not available” within 24 hours so it doesn’t count against your reliability.
      </p>

      {thread && <ChatDrawer thread={thread} messages={messages[chatId] || []} flags={flags} draft={draft} onDraft={setDraft} onSend={send} onClose={closeChat} />}
      {letterBooking && <AllocationDrawer booking={letterBooking} photos={letterPhotos} onTogglePhoto={togglePhoto} onClose={closeLetter} onSend={sendLetter} />}
    </DealerMain>
  );
}
