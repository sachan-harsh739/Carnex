"use client";

/*
 * ProfileView — My profile (from the account menu).
 *
 * State kept here:
 *   profile – saved details;  draft – a copy while "Edit" is on (null = viewing)
 *   saved   – shows the "✓ Changes saved" pill after saving
 *   tfa     – two-step verification switch
 *   others  – whether other devices are still logged in
 *   alerts  – which channels (App / SMS / Email) each alert uses
 *
 * Locked fields (role, mobile) stay read-only even while editing.
 * API-ready: `save`, `toggleTfa`, `signOutOthers` and `flip` map to PATCH/DELETE calls.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import {
  ACCESS,
  ALERT_CHANNELS,
  ALERT_SETTINGS,
  OTHER_SESSIONS,
  PASSWORD_CHANGED,
  PROFILE,
  PROFILE_BADGES,
  PROFILE_FIELDS,
  PROFILE_SINCE,
  THIS_DEVICE,
} from "@/app/data/dealer/profile";
import { DEALER } from "@/app/data/dealer/routes";
import { DEALER_USER } from "@/app/data/dealer/user";
import { DealerHeading, DealerMain, dbtn } from "../ui";

const card = "flex flex-col rounded-[14px] bg-white px-4 py-5 sm:px-[22px]";

export function ProfileView() {
  const toast = useToast();
  const [profile, setProfile] = useState(PROFILE);
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(false);
  const [tfa, setTfa] = useState(true);
  const [others, setOthers] = useState(true);
  const [alerts, setAlerts] = useState(() => Object.fromEntries(ALERT_SETTINGS.map((a) => [a.key, a.on])));

  const editing = !!draft;
  const f = draft || profile;
  const initials = f.name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Tick / untick one alert channel. Required alerts must keep at least one channel on.
  const flip = (row, i) => {
    const next = alerts[row.key].slice();
    next[i] = !next[i];
    if (row.required && !next.some(Boolean)) return;
    setAlerts({ ...alerts, [row.key]: next });
    setSaved(false);
  };

  const sessions = [{ ...THIS_DEVICE, current: true }, ...(others ? OTHER_SESSIONS : [])];

  return (
    <DealerMain gap={20}>
      <DealerHeading
        title="My profile"
        sub={
          <>
            Your login, contact details, security and alerts. Dealership details live in{" "}
            <Link href={DEALER.showroom} className="font-semibold text-navy hover:text-brand-dark">
              Showroom settings
            </Link>
            .
          </>
        }
      >
        {saved && (
          <span role="status" className="rounded-full bg-blue-100 px-3 py-2 text-[13px] font-bold text-blue-900">
            ✓ Changes saved
          </span>
        )}
      </DealerHeading>

      <section aria-label="Profile summary" className="flex flex-wrap items-center gap-5 rounded-2xl bg-navy px-5 py-[22px] text-white sm:px-6">
        <span aria-hidden="true" className="flex size-[72px] flex-none items-center justify-center rounded-full border-2 border-brand-soft bg-navy-line font-display text-[28px] font-bold text-brand-soft">
          {initials}
        </span>
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
          <b className="font-display text-[22px]">{f.name}</b>
          <span className="text-sm text-slate-300">
            {f.role} · {DEALER_USER.dealership} · {DEALER_USER.brand}
          </span>
          <span className="text-[13px] text-slate-300">{PROFILE_SINCE}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {PROFILE_BADGES.map((b) => (
            <span key={b.label} className="flex min-w-[110px] flex-col gap-0.5 rounded-xl border border-navy-line bg-navy-raised px-3.5 py-2.5">
              <span className="text-xs text-slate-300">{b.label}</span>
              <b className="text-[15px]" style={{ color: b.color }}>
                {b.value}
              </b>
            </span>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-start gap-4">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
          <section aria-label="Personal details" className={`${card} gap-3.5`}>
            <div className="flex items-center justify-between gap-2.5">
              <h2 className="m-0 text-lg font-bold">Personal details</h2>
              {editing ? (
                <span className="flex gap-2">
                  <button type="button" onClick={() => setDraft(null)} className={`${dbtn.ghost} min-h-10 px-3.5`}>
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfile({ ...draft });
                      setDraft(null);
                      setSaved(true);
                    }}
                    className={`${dbtn.primary} min-h-10 px-4`}
                  >
                    Save changes
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDraft({ ...profile });
                    setSaved(false);
                  }}
                  className={`${dbtn.outline} min-h-10 px-4`}
                >
                  Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
              {PROFILE_FIELDS.map((x) => {
                const readOnly = !editing || x.locked;
                return (
                  <label key={x.key} className="flex flex-col gap-1.5 text-xs font-bold tracking-[0.5px] text-slate-600">
                    {x.label}
                    {readOnly ? (
                      <span className="flex min-h-[42px] flex-wrap items-center gap-2 break-all text-[15px] font-medium tracking-normal text-navy">
                        {f[x.key]}
                        {x.verified && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-900">Verified</span>}
                      </span>
                    ) : (
                      <input
                        type={x.type}
                        value={f[x.key]}
                        onChange={(e) => setDraft({ ...draft, [x.key]: e.target.value })}
                        className="h-[42px] rounded-[10px] border border-slate-300 px-3 text-[15px] font-medium tracking-normal text-navy outline-none focus:border-navy"
                      />
                    )}
                    <span className="text-xs font-medium tracking-normal text-slate-500">{x.hint}</span>
                  </label>
                );
              })}
            </div>
          </section>

          <section aria-label="Login and security" className={`${card} gap-1`}>
            <h2 className="m-0 mb-2 text-lg font-bold">Login &amp; security</h2>
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 py-3">
              <span className="flex flex-col gap-0.5">
                <b className="text-[15px]">Password</b>
                <span className="text-[13px] text-slate-600">{PASSWORD_CHANGED}</span>
              </span>
              <button type="button" onClick={() => toast("A password reset link would be sent to your work email (demo).")} className={`${dbtn.outline} min-h-10 px-3.5`}>
                Change password
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 py-3">
              <span className="flex flex-col gap-0.5">
                <b className="text-[15px]">Two-step verification</b>
                <span className="text-[13px] text-slate-600">{tfa ? "On · OTP on your mobile at every new login" : "Off · turn on to protect bookings and payouts"}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={tfa}
                aria-label="Two-step verification"
                onClick={() => setTfa(!tfa)}
                className={`relative h-[30px] w-[52px] cursor-pointer rounded-full border-0 p-0 transition-colors ${tfa ? "bg-blue-900" : "bg-slate-300"}`}
              >
                <span className="absolute top-[3px] size-6 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-[left]" style={{ left: tfa ? 25 : 3 }} />
              </button>
            </div>
            <div className="flex flex-col gap-2 border-t border-slate-200 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <b className="text-[15px]">Where you’re logged in</b>
                {others && (
                  <button type="button" onClick={() => setOthers(false)} className={`${dbtn.ghost} min-h-9 !rounded-lg !border-red-700 px-3 text-[13px] !text-red-700`}>
                    Log out other devices
                  </button>
                )}
              </div>
              {sessions.map((s) => (
                <div key={s.dev} className="flex items-center justify-between gap-2.5 rounded-[10px] bg-slate-50 px-3 py-2.5 text-sm">
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <b>{s.dev}</b>
                    <span className="text-xs text-slate-600">{s.where}</span>
                  </span>
                  <span className={`flex-none text-xs font-bold ${s.current ? "text-blue-900" : "text-slate-600"}`}>{s.when}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <section aria-label="Alerts" className={`${card} gap-2.5`}>
            <div className="flex flex-col gap-0.5">
              <h2 className="m-0 text-lg font-bold">Alerts</h2>
              <span className="text-[13px] text-slate-600">What we notify you about, and where.</span>
            </div>
            <div className="grid grid-cols-[1fr_repeat(3,44px)] items-center gap-1.5 text-[11px] font-bold tracking-[0.5px] text-slate-600">
              <span />
              {ALERT_CHANNELS.map((c) => (
                <span key={c} className="text-center">
                  {c.toUpperCase()}
                </span>
              ))}
            </div>
            {ALERT_SETTINGS.map((row) => (
              <div key={row.key} className="grid grid-cols-[1fr_repeat(3,44px)] items-center gap-1.5 border-t border-slate-200 py-2">
                <span className="text-sm text-navy">{row.label}</span>
                {alerts[row.key].map((on, i) => (
                  <button
                    key={i}
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    aria-label={`${row.label} by ${ALERT_CHANNELS[i]}`}
                    onClick={() => flip(row, i)}
                    className={`size-6 cursor-pointer justify-self-center rounded-md border-2 p-0 text-[13px] font-bold leading-none text-white ${on ? "border-navy bg-navy" : "border-slate-300 bg-white"}`}
                  >
                    {on ? "✓" : ""}
                  </button>
                ))}
              </div>
            ))}
            <span className="text-xs text-slate-500">Stock-check and payment alerts can’t be fully turned off — at least one channel stays on.</span>
          </section>

          <section aria-label="Role and access" className={`${card} gap-2.5`}>
            <div className="flex items-baseline justify-between">
              <h2 className="m-0 text-lg font-bold">Your access</h2>
              <span className="rounded-full bg-blue-100 px-2.5 py-[3px] text-xs font-bold text-blue-900">{f.role}</span>
            </div>
            {ACCESS.map((a) => (
              <div key={a.area} className="flex justify-between gap-2.5 text-sm">
                <span className="text-slate-700">{a.area}</span>
                <b className="text-right text-blue-900">{a.level}</b>
              </div>
            ))}
            <span className="text-xs text-slate-500">
              As the owner you can add staff and change roles in{" "}
              <Link href={DEALER.showroom} className="font-semibold text-navy hover:text-brand-dark">
                Showroom &amp; staff settings
              </Link>
              .
            </span>
          </section>

          <section aria-label="Account" className="flex flex-col gap-2.5 rounded-[14px] bg-white px-4 py-[18px] sm:px-[22px]">
            <Link
              href={DEALER.login}
              className="flex min-h-11 items-center justify-center rounded-[10px] border border-red-700 text-sm font-bold text-red-700 no-underline hover:bg-red-50 hover:text-red-700"
            >
              Log out
            </Link>
          </section>
        </div>
      </div>
    </DealerMain>
  );
}
