"use client";

/*
 * AccountSettings — everything on the Account page (C7):
 * section menu, profile, privacy & consent switches, notification channels,
 * devices and "Your data" actions.
 *
 * Frontend only: switches and checkboxes change local React state so the UI
 * responds, but nothing is saved. Buttons that would need a server
 * (Edit, Download, Delete…) show a short "demo" message instead.
 * API-ready: each handler below is where a PATCH/POST request would go.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AL } from "@/app/data/after-login/routes";
import { CHANNEL_ALERTS, CONSENTS, DEVICES, PROFILE } from "@/app/data/after-login/account";

/* Left-hand menu: each item scrolls to a section with the same id. */
const SECTIONS = [
  { id: "profile", label: "Profile" },
  { id: "consent", label: "Privacy & consent" },
  { id: "alerts", label: "Notifications" },
  { id: "devices", label: "Devices" },
  { id: "data", label: "Your data" },
];

const card = "scroll-mt-6 rounded-2xl bg-white p-5 sm:p-6";
const smallBtn = "min-h-10 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-navy";
const wideBtn = "min-h-11 cursor-pointer rounded-[10px] border border-slate-300 bg-white text-sm font-semibold text-navy transition-colors hover:border-navy";

export function AccountSettings() {
  const toast = useToast();
  const demo = () => toast("This is a frontend preview — nothing was changed.");

  // --- State ---
  const [section, setSection] = useState("profile"); // highlighted menu item
  const [consents, setConsents] = useState(CONSENTS); // privacy switches
  const [channels, setChannels] = useState(CHANNEL_ALERTS); // alert checkboxes
  const [devices, setDevices] = useState(DEVICES); // signed-in devices

  const flipConsent = (id) => setConsents((cur) => cur.map((c) => (c.id === id ? { ...c, on: !c.on } : c)));
  const flipChannel = (id, key) => setChannels((cur) => cur.map((r) => (r.id === id ? { ...r, [key]: !r[key] } : r)));

  return (
    <div className="flex flex-wrap items-start gap-6">
      {/* ---------- Section menu ---------- */}
      <nav aria-label="Account sections" className="flex flex-[1_1_220px] flex-col gap-0.5 rounded-2xl bg-white p-2.5 lg:sticky lg:top-6">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setSection(s.id)}
            aria-current={section === s.id ? "true" : undefined}
            className={`flex min-h-11 items-center rounded-[10px] px-3.5 text-[15px] text-navy no-underline transition-colors hover:bg-slate-100 ${
              section === s.id ? "bg-slate-100 font-semibold" : "font-medium"
            }`}
          >
            {s.label}
          </a>
        ))}
        <Link href={AL.logout} className="mt-1.5 flex min-h-11 items-center rounded-[10px] border-t border-slate-200 px-3.5 text-[15px] font-semibold text-red-700 no-underline hover:bg-red-50 hover:text-red-700">
          Log out
        </Link>
      </nav>

      <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-[18px]">
        {/* ---------- Profile ---------- */}
        <section id="profile" className={`${card} flex flex-col gap-4`}>
          <div className="flex items-center justify-between gap-3">
            <h2 className="m-0 text-lg font-bold">Profile</h2>
            <button type="button" onClick={demo} className={smallBtn}>
              Edit
            </button>
          </div>
          <dl className="m-0 grid gap-4 text-[15px] [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
            {PROFILE.map((p) => (
              <div key={p.label} className="flex flex-col gap-1">
                <dt className="text-xs font-bold text-slate-600">{p.label}</dt>
                <dd className="m-0 font-semibold">{p.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Privacy & consent ---------- */}
        <section id="consent" className={`${card} flex flex-col gap-3.5`}>
          <h2 className="m-0 text-lg font-bold">Privacy &amp; consent</h2>
          <p className="m-0 text-sm text-slate-600">
            Each permission is separate. Withdrawing one stops future sharing; it doesn’t undo data already shared for an active booking.
          </p>
          <div className="flex flex-col">
            {consents.map((c) => (
              <label key={c.id} className="flex cursor-pointer items-center justify-between gap-4 border-t border-slate-200 py-3.5">
                <span className="flex flex-col gap-0.5">
                  <b className="text-[15px]">{c.title}</b>
                  <span className="text-[13px] text-slate-600">{c.note}</span>
                </span>
                <Switch checked={c.on} onChange={() => flipConsent(c.id)} label={c.title} />
              </label>
            ))}
          </div>
          <button type="button" onClick={demo} className="cursor-pointer self-start border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark">
            Download consent receipts
          </button>
        </section>

        {/* ---------- Notification channels (table scrolls sideways on phones) ---------- */}
        <section id="alerts" className="relative scroll-mt-6 overflow-x-auto rounded-2xl bg-white">
          <h2 className="m-0 px-6 pb-2 pt-[22px] text-lg font-bold">Notification channels</h2>
          <table className="w-full min-w-[520px] border-collapse text-center text-sm">
            <thead>
              <tr className="text-slate-600">
                <th scope="col" className="px-6 py-2.5 text-left font-semibold">Alert</th>
                <th scope="col" className="p-2.5 font-semibold">SMS</th>
                <th scope="col" className="p-2.5 font-semibold">WhatsApp</th>
                <th scope="col" className="p-2.5 font-semibold">Email</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((row) => (
                <tr key={row.id} className="border-t border-slate-200">
                  <th scope="row" className="px-6 py-3 text-left font-medium">{row.label}</th>
                  {["sms", "whatsapp", "email"].map((key) => {
                    const locked = row.locked?.includes(key);
                    return (
                      <td key={key}>
                        <input
                          type="checkbox"
                          checked={row[key]}
                          disabled={locked}
                          onChange={() => flipChannel(row.id, key)}
                          aria-label={`${row.label}: ${key === "sms" ? "SMS" : key === "whatsapp" ? "WhatsApp" : "Email"}${locked ? ", always on" : ""}`}
                          className="size-[18px] cursor-pointer accent-navy disabled:cursor-not-allowed"
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {/* ---------- Devices ---------- */}
          <section id="devices" className={`${card} flex flex-col gap-3`}>
            <h2 className="m-0 text-lg font-bold">Devices</h2>
            {devices.map((d, i) => (
              <div key={d.id} className={`flex items-center justify-between gap-2.5 text-sm ${i > 0 ? "border-t border-slate-200 pt-3" : ""}`}>
                <span>
                  <b>{d.name}</b>
                  <br />
                  <span className="text-slate-600">{d.note}</span>
                </span>
                {!d.current && (
                  <button type="button" onClick={() => setDevices((cur) => cur.filter((x) => x.id !== d.id))} className={`${smallBtn} px-3.5 text-[13px]`}>
                    Log out
                  </button>
                )}
              </div>
            ))}
          </section>

          {/* ---------- Your data ---------- */}
          <section id="data" className={`${card} flex flex-col gap-3`}>
            <h2 className="m-0 text-lg font-bold">Your data</h2>
            <button type="button" onClick={demo} className={wideBtn}>
              Download my data
            </button>
            <button type="button" onClick={demo} className={wideBtn}>
              Ask to correct my data
            </button>
            <button type="button" onClick={demo} className="min-h-11 cursor-pointer rounded-[10px] border border-red-200 bg-red-50 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100">
              Delete my account
            </button>
            <span className="text-[13px] text-slate-600">Booking and invoice records are kept as long as the law requires. Data is stored in India.</span>
          </section>
        </div>
      </div>
    </div>
  );
}

/* An on/off switch built on a real checkbox (keeps keyboard + screen-reader support). */
function Switch({ checked, onChange, label }) {
  return (
    <span className="relative inline-flex h-6 w-11 flex-none">
      <input type="checkbox" role="switch" checked={checked} onChange={onChange} aria-label={label} className="peer absolute inset-0 m-0 cursor-pointer opacity-0" />
      <span aria-hidden="true" className="pointer-events-none h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-navy peer-focus-visible:ring-2 peer-focus-visible:ring-brand" />
      <span aria-hidden="true" className="pointer-events-none absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
    </span>
  );
}
