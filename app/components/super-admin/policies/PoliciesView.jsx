"use client";

/*
 * "Policies & messages" — three tabs:
 *
 *   1. Chat policy  — detection rules (tick / action / hide), timing,
 *      strikes, access & storage, and every buyer–dealer conversation
 *      (search, city + status filters, logged export, read-only transcript).
 *   2. Notification templates — pick a template, switch channel/language,
 *      edit the text (live preview), "Send test to me", "Submit vN for approval".
 *   3. Consent & privacy — consent purposes, notice versions, data rights
 *      requests (Process / Send / Review), storage facts.
 *
 * The tab can be opened from a link with ?tab=chat|tpl|con (the Dashboard's
 * "Data rights requests" row uses ?tab=con).
 *
 * Frontend only: edits live in state; buttons show what would happen.
 */

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/app/components/AppProviders";
import { AdminDrawer, DrawerHeader } from "@/app/components/admin/Drawer";
import { scanText } from "@/app/components/after-login/chat/chatFilter";
import { DEALER_CHATS } from "@/app/data/admin/dealers";
import {
  CHAT_CITY_FILTERS,
  CHAT_STATUS_FILTERS,
  CHAT_STATUS_TONES,
  CHAT_STRIKES,
  CHAT_TIMING,
  CONSENT_PURPOSES,
  CONVERSATIONS,
  CONVERSATIONS_TOTAL,
  DETECTION_RULES,
  DETECT_ACTIONS,
  DETECT_HIDE,
  NOTICE_VERSIONS,
  POLICY_TABS,
  PRIVACY_FACTS,
  RIGHTS_REQUESTS,
  TEMPLATES,
  TEMPLATE_AUDIENCES,
  TEMPLATE_CHANNELS,
  TEMPLATE_PREVIEW_TIME,
  TEMPLATE_SAMPLE,
} from "@/app/data/super-admin";
import { NumBox, Pagination, SaHeading, SaMain, SearchInput, SettingChip, SettingRow, TickBox, sbtn, sselect } from "../ui";

export function PoliciesView() {
  const params = useSearchParams();
  const router = useRouter();
  const fromUrl = params.get("tab");
  const [tab, setTab] = useState(POLICY_TABS.some((t) => t.id === fromUrl) ? fromUrl : "chat");

  function pick(id) {
    setTab(id);
    // Keep the address in sync so the tab survives a refresh or a shared link.
    router.replace(id === "chat" ? "?" : `?tab=${id}`, { scroll: false });
  }

  return (
    <SaMain gap={20}>
      <SaHeading title="Policies & messages" sub="What buyers and dealers are told, what they agree to, and what is allowed in chats." />

      <div role="tablist" aria-label="Policy area" className="flex max-w-full flex-wrap gap-1.5 self-start rounded-xl bg-white p-1.5">
        {POLICY_TABS.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(t.id)}
              className={`flex min-h-[42px] cursor-pointer flex-col items-start justify-center rounded-lg border-0 px-4 text-left text-sm font-semibold transition-colors ${
                on ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-slate-100"
              }`}
            >
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === "chat" && <ChatPolicy />}
      {tab === "tpl" && <Templates />}
      {tab === "con" && <Consent />}
    </SaMain>
  );
}

/* Shared look of the white settings cards on this page. */
function Box({ title, className = "", children, label }) {
  return (
    <section aria-label={label || title} className={`flex min-w-0 flex-col gap-3.5 rounded-[14px] bg-white p-4 sm:p-[22px] ${className}`}>
      {title && <h2 className="m-0 text-[17px] font-bold">{title}</h2>}
      {children}
    </section>
  );
}

const cellSelect = "h-10 cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-[13px] font-semibold text-navy outline-none focus:border-navy";

/* ================= 1. Chat policy ================= */

function ChatPolicy() {
  const toast = useToast();
  const [rules, setRules] = useState(DETECTION_RULES);
  const [timing, setTiming] = useState(CHAT_TIMING);
  const [strikes, setStrikes] = useState(CHAT_STRIKES);
  const [q, setQ] = useState("");
  const [city, setCity] = useState(CHAT_CITY_FILTERS[0]);
  const [status, setStatus] = useState(CHAT_STATUS_FILTERS[0]);
  const [openChat, setOpenChat] = useState(null);

  const dirty = rules !== DETECTION_RULES || timing !== CHAT_TIMING || strikes !== CHAT_STRIKES;
  const setRule = (id, patch) => setRules((list) => list.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const query = q.trim().toLowerCase();
  const convs = CONVERSATIONS.filter((c) => {
    if (status === "Flagged only" && c.flags === 0) return false;
    if (status === "Clean" && c.flags > 0) return false;
    if (city !== "All cities" && !city.startsWith(c.city)) return false;
    if (!query) return true;
    const chat = DEALER_CHATS.find((x) => x.id === c.chatId);
    const text = [c.dealer, c.buyer, c.ref, ...(chat ? chat.msgs.map((m) => m.t) : [])].join(" ").toLowerCase();
    return text.includes(query);
  });

  return (
    <div className="flex flex-col gap-5">
      <SaHeading
        as="h2"
        title="Chat policy & messages"
        sub="What gets hidden in buyer–dealer chats, what happens to dealers who break the rules, and every conversation on the platform."
      >
        <button
          type="button"
          onClick={() =>
            toast(dirty ? "Policy changes sent to a second Super Admin. They apply to new messages once approved." : "No policy changes to publish yet.")
          }
          className={`${sbtn.primary} min-h-11 px-5`}
        >
          Publish policy changes
        </button>
      </SaHeading>

      <Box title="Detection rules">
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs tracking-[1px] text-slate-600">
                <th scope="col" className="p-2">
                  WHAT WE DETECT
                </th>
                <th scope="col" className="p-2">
                  EXAMPLE
                </th>
                <th scope="col" className="p-2">
                  ACTION
                </th>
                <th scope="col" className="p-2">
                  HIDE FROM BUYER
                </th>
              </tr>
            </thead>
            <tbody>
              {rules.map((r) => (
                <tr key={r.id} className="border-t border-slate-200">
                  <td className="px-2 py-3">
                    <label className="flex cursor-pointer items-center gap-2.5 font-semibold">
                      <TickBox checked={r.on} onChange={(on) => setRule(r.id, { on })} size={18} />
                      {r.label}
                    </label>
                  </td>
                  <td className="px-2 py-3 text-slate-600">{r.example}</td>
                  <td className="px-2 py-3">
                    <select aria-label={`${r.label} action`} value={r.action} disabled={!r.on} onChange={(e) => setRule(r.id, { action: e.target.value })} className={cellSelect}>
                      {DETECT_ACTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-2 py-3">
                    <select aria-label={`${r.label} hide from buyer`} value={r.hide} disabled={!r.on} onChange={(e) => setRule(r.id, { hide: e.target.value })} className={cellSelect}>
                      {DETECT_HIDE.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <span className="text-[13px] text-slate-600">Buyer messages are checked with the same rules, so buyers can’t share their own number before the window ends either.</span>
      </Box>

      <div className="flex flex-wrap gap-5">
        <Box title="Timing" className="flex-[1_1_340px]">
          <SettingRow label="Unlock contact sharing">
            <NumBox value={timing.unlockHours} onChange={(v) => setTiming((t) => ({ ...t, unlockHours: v }))} label="Unlock contact sharing" />
            hours after payment
          </SettingRow>
          <SettingRow label="Apply rules before payment">
            <TickBox checked={timing.beforePayment} onChange={(v) => setTiming((t) => ({ ...t, beforePayment: v }))} label="Apply rules before payment" />
          </SettingRow>
          <SettingRow label="Live warning to dealer while typing">
            <TickBox checked={timing.liveWarning} onChange={(v) => setTiming((t) => ({ ...t, liveWarning: v }))} label="Live warning to dealer" />
          </SettingRow>
        </Box>
        <Box title="Strikes (rolling 90 days)" className="flex-[1_1_340px]">
          <SettingRow label="Warning email to dealer at">
            <NumBox value={strikes.warnAt} onChange={(v) => setStrikes((s) => ({ ...s, warnAt: v }))} label="Warning email to dealer at" />
            flag
          </SettingRow>
          <SettingRow label="Pause all offers for review at">
            <NumBox value={strikes.pauseAt} onChange={(v) => setStrikes((s) => ({ ...s, pauseAt: v }))} label="Pause all offers for review at" />
            flags
          </SettingRow>
          <SettingRow label="Suspend dealer at">
            <NumBox value={strikes.suspendAt} onChange={(v) => setStrikes((s) => ({ ...s, suspendAt: v }))} label="Suspend dealer at" />
            flags
          </SettingRow>
        </Box>
        <Box title="Access & storage" label="Access and storage" className="flex-[1_1_340px]">
          <SettingRow label="Read full transcripts">
            <SettingChip bg="#DBEAFE" fg="#1E3A8A">
              Admin + Super admin · all chats
            </SettingChip>
          </SettingRow>
          <SettingRow label="Delete chats">
            <SettingChip bg="#F1F5F9" fg="#475569">
              Not allowed · kept permanently
            </SettingChip>
          </SettingRow>
          <span className="text-[13px] leading-normal text-slate-600">
            Every customer–dealer chat is stored encrypted and kept as a permanent, read-only record. No one, including customers, dealers, Admins and Super admins,
            can delete or edit a message. Admin and Super admin can read all chats with original text; every transcript opened or exported is written to the audit
            log.
          </span>
        </Box>
      </div>

      <Box label="All customer–dealer chats">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2 className="m-0 text-[17px] font-bold">All customer–dealer chats</h2>
            <span className="text-[13px] text-slate-600">Every conversation, flagged or clean · read-only, no delete</span>
          </div>
          <div className="flex max-w-full flex-wrap gap-2.5">
            <SearchInput
              label="Search conversations"
              placeholder="Search dealer, buyer, booking or text"
              value={q}
              onChange={setQ}
              h="h-10"
              rounded="rounded-lg"
              className="w-[280px] max-w-full"
            />
            <select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)} className={sselect}>
              {CHAT_CITY_FILTERS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={sselect}>
              {CHAT_STATUS_FILTERS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => toast("Chat export started — it will be emailed to you. This export is written to the audit log.")}
              className={`${sbtn.smGhost} min-h-10 px-3.5`}
            >
              Export (logged)
            </button>
          </div>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs tracking-[1px] text-slate-600">
                <th scope="col" className="p-2">
                  LAST MESSAGE
                </th>
                <th scope="col" className="p-2">
                  CITY
                </th>
                <th scope="col" className="p-2">
                  DEALER
                </th>
                <th scope="col" className="p-2">
                  BUYER
                </th>
                <th scope="col" className="p-2">
                  BOOKING / REQUEST
                </th>
                <th scope="col" className="p-2 text-right">
                  MESSAGES
                </th>
                <th scope="col" className="p-2 text-right">
                  FLAGS
                </th>
                <th scope="col" className="p-2">
                  STATUS
                </th>
                <th scope="col" className="p-2">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {convs.map((c) => (
                <tr key={c.id} className="border-t border-slate-200">
                  <td className="px-2 py-3">{c.last}</td>
                  <td className="px-2 py-3">{c.city}</td>
                  <td className="px-2 py-3 font-semibold">{c.dealer}</td>
                  <td className="px-2 py-3">{c.buyer}</td>
                  <td className="px-2 py-3">{c.ref}</td>
                  <td className="px-2 py-3 text-right">{c.messages}</td>
                  <td className="px-2 py-3 text-right">{c.flags}</td>
                  <td className="px-2 py-3">
                    <span
                      className="whitespace-nowrap rounded-full px-2 py-[3px] text-xs font-bold"
                      style={{ background: CHAT_STATUS_TONES[c.status].bg, color: CHAT_STATUS_TONES[c.status].fg }}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-2 py-3">
                    <button
                      type="button"
                      onClick={() => setOpenChat(c)}
                      className="cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark"
                    >
                      Open transcript
                    </button>
                  </td>
                </tr>
              ))}
              {convs.length === 0 && (
                <tr className="border-t border-slate-200">
                  <td colSpan={9} className="px-2 py-5 text-slate-600">
                    No conversations match these filters on this page.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination total={CONVERSATIONS_TOTAL} noun="conversations" perPage={25} perPageOptions={[10, 25, 50]} className="mt-1" />
      </Box>

      {openChat && <TranscriptDrawer conv={openChat} onClose={() => setOpenChat(null)} />}
    </div>
  );
}

/* Read-only transcript: original text, with the detected parts marked. */
function TranscriptDrawer({ conv, onClose }) {
  const chat = DEALER_CHATS.find((x) => x.id === conv.chatId);
  const tone = CHAT_STATUS_TONES[conv.status];
  return (
    <AdminDrawer label={`Transcript · ${conv.dealer}`} width={560} onClose={onClose}>
      <DrawerHeader
        title={conv.dealer.split(" · ")[0]}
        lines={[`${conv.buyer} · ${conv.ref} · ${conv.city}`, `${conv.messages} messages · ${conv.flags} flag${conv.flags === 1 ? "" : "s"}`]}
        right={
          <span className="hidden rounded-full px-2 py-[3px] text-xs font-bold sm:inline" style={{ background: tone.bg, color: tone.fg }}>
            {conv.status}
          </span>
        }
        onClose={onClose}
      />
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-slate-50 px-4 py-5 sm:px-[22px]">
        <span className="self-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
          {chat?.stage} · original text · read-only
        </span>
        {(chat?.msgs || []).map((m, i) => {
          const dealer = m.w === "Dealer";
          const { segs, kinds } = scanText(m.t, false);
          return (
            <div key={i} className={`flex max-w-[85%] flex-col gap-1 ${dealer ? "self-start" : "self-end items-end"}`}>
              <span className="text-[11px] font-bold tracking-[0.5px] text-slate-500">
                {dealer ? "DEALER" : "BUYER"} · {m.at}
              </span>
              <div className={`rounded-xl px-3.5 py-2.5 text-sm leading-normal ${dealer ? "bg-white text-navy" : "bg-navy text-white"}`}>
                {segs.map((s, j) =>
                  s.hidden ? (
                    <mark key={j} title={s.t} className="rounded bg-red-100 px-0.5 text-red-800">
                      {s.raw}
                    </mark>
                  ) : (
                    <span key={j}>{s.t}</span>
                  )
                )}
              </div>
              {kinds.length > 0 && <span className="text-[11px] font-semibold text-red-700">Hidden from {dealer ? "buyer" : "dealer"}: {kinds.join(", ")}</span>}
            </div>
          );
        })}
      </div>
      <footer className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600 sm:px-[22px]">
        Messages can’t be edited or deleted. Opening this transcript was written to the audit log.
      </footer>
    </AdminDrawer>
  );
}

/* ================= 2. Notification templates ================= */

function Templates() {
  const toast = useToast();
  const [audience, setAudience] = useState(TEMPLATE_AUDIENCES[0]);
  const [channel, setChannel] = useState(TEMPLATE_CHANNELS[0]);
  const [selId, setSelId] = useState(TEMPLATES[0].id);
  const [variantId, setVariantId] = useState(TEMPLATES[0].variants[0].id);
  // Edited texts: "templateId:variantId" → text.
  const [texts, setTexts] = useState({});
  const [submitted, setSubmitted] = useState({}); // templateId → true

  const list = TEMPLATES.filter((t) => channel === "All channels" || t.channels.includes(channel));
  const tpl = TEMPLATES.find((t) => t.id === selId);
  const variant = tpl.variants.find((v) => v.id === variantId) || tpl.variants[0];
  const key = `${tpl.id}:${variant.id}`;
  const text = texts[key] ?? variant.text;
  const preview = useMemo(() => tpl.vars.reduce((s, v) => s.split(v).join(TEMPLATE_SAMPLE[v] ?? v), text), [text, tpl]);

  function choose(t) {
    setSelId(t.id);
    setVariantId(t.variants[0].id);
  }

  return (
    <div className="flex flex-wrap items-start gap-5">
      <section aria-label="Template list" className="min-w-0 flex-[1_1_340px] overflow-hidden rounded-[14px] bg-white">
        <div className="flex gap-2 border-b border-slate-200 p-3.5">
          <select aria-label="Audience" value={audience} onChange={(e) => setAudience(e.target.value)} className={`${sselect} flex-1 !font-medium`}>
            {TEMPLATE_AUDIENCES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <select aria-label="Channel" value={channel} onChange={(e) => setChannel(e.target.value)} className={`${sselect} flex-1 !font-medium`}>
            {TEMPLATE_CHANNELS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        {list.map((t, i) => {
          const on = t.id === selId;
          return (
            <button
              key={t.id}
              type="button"
              aria-current={on ? "true" : undefined}
              onClick={() => choose(t)}
              className={`flex w-full cursor-pointer flex-col gap-1 border-0 px-4 py-3.5 text-left ${on ? "bg-slate-100" : "bg-white hover:bg-slate-50"}`}
              style={{ borderTop: i ? "1px solid #E2E8F0" : undefined, borderLeft: on ? "4px solid #FF5500" : undefined }}
            >
              <b className="text-sm text-navy">{t.id}</b>
              <span className={`text-[13px] ${t.pending ? "font-semibold text-rust" : "text-slate-600"}`}>{submitted[t.id] ? `${t.status} · ${t.next} sent for approval` : t.status}</span>
            </button>
          );
        })}
        {list.length === 0 && <p className="m-0 px-4 py-5 text-sm text-slate-600">No templates on this channel.</p>}
      </section>

      <section aria-label="Template editor" className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
        <div className="flex flex-col gap-3.5 rounded-[14px] bg-white p-4 sm:p-[22px]">
          <div className="flex flex-wrap items-start justify-between gap-2.5">
            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="m-0 break-all font-display text-2xl font-bold">{tpl.id}</h2>
              <span className="text-[13px] text-slate-600">{tpl.purpose}</span>
            </div>
            <span className="rounded-md bg-blue-100 px-2 py-1 text-xs font-bold text-blue-900">{tpl.version}</span>
          </div>
          <div role="tablist" aria-label="Channel and language" className="flex flex-wrap gap-1.5">
            {tpl.variants.map((v) => {
              const on = v.id === variant.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setVariantId(v.id)}
                  className={`min-h-[38px] cursor-pointer rounded-lg px-3 text-[13px] font-semibold ${on ? "border-0 bg-navy text-white" : "border border-slate-300 bg-white text-navy hover:border-navy"}`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Message
            <textarea
              rows={5}
              value={text}
              onChange={(e) => setTexts((m) => ({ ...m, [key]: e.target.value }))}
              className="resize-y rounded-[10px] border border-slate-300 p-3 text-[15px] font-normal leading-normal text-navy outline-none focus:border-navy"
            />
          </label>
          <div className="flex flex-wrap gap-1.5 text-[13px]">
            <span className="self-center font-semibold text-slate-600">Variables:</span>
            {tpl.vars.map((v) => (
              <code key={v} className="rounded-md bg-slate-100 px-2 py-1">
                {v}
              </code>
            ))}
          </div>
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-3 rounded-[10px] bg-slate-100 p-3.5 text-sm">
            {tpl.meta.map((m) => (
              <div key={m.dt}>
                <dt className="text-xs font-bold text-slate-600">{m.dt}</dt>
                <dd className="m-0 mt-0.5 font-semibold">{m.dd}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => toast(`Test “${tpl.id}” (${variant.label}) sent to your number.`)} className={`${sbtn.ghost} min-h-11 px-4`}>
              Send test to me
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted((s) => ({ ...s, [tpl.id]: true }));
                toast(`${tpl.id} ${tpl.next} sent for WhatsApp/DLT approval and a second Super Admin sign-off.`);
              }}
              className={`${sbtn.primary} min-h-11 px-[18px]`}
            >
              Submit {tpl.next} for approval
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 rounded-[14px] bg-white p-4 sm:p-[22px]">
          <h2 className="m-0 text-base font-bold">Preview</h2>
          <div className="max-w-[420px] self-start rounded-2xl bg-slate-200 p-4">
            <div className="rounded-[12px_12px_12px_4px] bg-white px-3.5 py-3 text-sm leading-normal">
              <span className="whitespace-pre-wrap break-words">{preview}</span>
              <span className="mt-1 block text-right text-[11px] text-slate-600">{TEMPLATE_PREVIEW_TIME}</span>
            </div>
          </div>
          <span className="text-[13px] text-slate-600">Edits go live only after WhatsApp/DLT approval and a second Super Admin sign-off.</span>
        </div>
      </section>
    </div>
  );
}

/* ================= 3. Consent & privacy ================= */

function Consent() {
  const toast = useToast();
  const [done, setDone] = useState({}); // rights request id → true
  const [draft, setDraft] = useState(false); // "Draft notice v4" pressed

  return (
    <div className="flex flex-col gap-5">
      <SaHeading as="h2" title="Consent & privacy notices">
        <button
          type="button"
          onClick={() => {
            setDraft(true);
            toast("Draft notice v4 created from v3. Adding a purpose will ask affected users to consent again.");
          }}
          className={`${sbtn.primary} min-h-11 px-4`}
        >
          Draft notice v4
        </button>
      </SaHeading>

      <section aria-label="Consent purposes" className="relative overflow-x-auto rounded-[14px] bg-white">
        <h2 className="m-0 px-4 pb-3 pt-5 text-lg font-bold sm:px-6">Consent purposes</h2>
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="bg-navy text-left text-white">
              <th scope="col" className="px-6 py-3 font-semibold">
                Purpose
              </th>
              <th scope="col" className="p-3 font-semibold">
                Shared with
              </th>
              <th scope="col" className="p-3 font-semibold">
                Required?
              </th>
              <th scope="col" className="p-3 text-right font-semibold">
                Granted
              </th>
              <th scope="col" className="p-3 text-right font-semibold">
                Withdrawn · 30d
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Notice
              </th>
            </tr>
          </thead>
          <tbody>
            {CONSENT_PURPOSES.map((p, i) => (
              <tr key={p.id} className={`border-t border-slate-200 ${i % 2 ? "bg-slate-50" : ""}`}>
                <td className="px-6 py-3.5">
                  <b>{p.id}</b>
                  <br />
                  <span className="text-slate-600">{p.note}</span>
                </td>
                <td className="px-3 py-3.5">{p.sharedWith}</td>
                <td className="px-3 py-3.5">{p.required}</td>
                <td className="px-3 py-3.5 text-right">{p.granted}</td>
                <td className="px-3 py-3.5 text-right">{p.withdrawn}</td>
                <td className="px-6 py-3.5">
                  {p.phase2 ? <span className="rounded-md bg-slate-200 px-2 py-1 text-xs font-bold text-slate-700">{p.notice}</span> : p.notice}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-[18px]">
        <section aria-label="Privacy notice versions" className="flex flex-col gap-3 rounded-[14px] bg-white p-4 sm:p-[22px]">
          <h2 className="m-0 text-lg font-bold">Privacy notice versions</h2>
          {draft && (
            <NoticeRow v="v4" lang=" · English" note="Draft · copied from v3 · needs a second Super Admin to publish" chip="Draft" chipBg="#FFF7ED" chipFg="#9A3412" />
          )}
          {NOTICE_VERSIONS.map((n) => (
            <NoticeRow
              key={n.v}
              v={n.v}
              lang={n.lang}
              note={n.note}
              chip={n.status}
              chipBg={n.status === "Live" ? "#DBEAFE" : "#E2E8F0"}
              chipFg={n.status === "Live" ? "#1E3A8A" : "#334155"}
            />
          ))}
          <span className="text-[13px] text-slate-600">
            A new version that adds a purpose asks every affected user again. Old consent records are kept with the version they agreed to.
          </span>
        </section>

        <section aria-label="Data rights requests" className="flex flex-col gap-3 rounded-[14px] bg-white p-4 sm:p-[22px]">
          <h2 className="m-0 text-lg font-bold">Data rights requests</h2>
          {RIGHTS_REQUESTS.map((r) => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 py-3 text-sm">
              <span className="min-w-0 flex-[1_1_200px]">
                <b>{r.kind}</b> · {r.who}
                <br />
                <span className="text-slate-600">{r.note}</span>
              </span>
              {done[r.id] ? (
                <span role="status" className="text-[13px] font-bold text-blue-900">
                  ✓ {r.done}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDone((d) => ({ ...d, [r.id]: true }));
                    toast(`${r.kind} request for ${r.who}: ${r.done.toLowerCase()}. Logged in the audit log.`);
                  }}
                  className={`${r.primary ? sbtn.smNavy : sbtn.smGhost} min-h-9 px-3`}
                >
                  {r.button}
                </button>
              )}
            </div>
          ))}
        </section>
      </div>

      <section aria-label="Privacy facts" className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-[18px] rounded-[14px] bg-navy p-4 text-sm leading-normal text-white sm:p-[22px]">
        {PRIVACY_FACTS.map((f) => (
          <div key={f.t} className="flex flex-col gap-1">
            <b>{f.t}</b>
            <span className="text-slate-300">{f.v}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function NoticeRow({ v, lang, note, chip, chipBg, chipFg }) {
  return (
    <div className="flex items-center justify-between gap-2.5 border-t border-slate-200 py-3 text-sm">
      <span>
        <b>{v}</b>
        {lang}
        <br />
        <span className="text-slate-600">{note}</span>
      </span>
      <span className="rounded-md px-2 py-1 text-xs font-bold" style={{ background: chipBg, color: chipFg }}>
        {chip}
      </span>
    </div>
  );
}
