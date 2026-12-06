"use client";

/*
 * Super Admin "My profile".
 *
 *   - Navy summary card (initials, name, role, three badges).
 *   - Personal details: "Edit" → inputs; "Save changes" / "Cancel".
 *     Role and mobile stay locked.
 *   - Login & security (id="security", the account menu links here):
 *     change password, two-step switch, logged-in devices.
 *   - Alerts grid (App / SMS / Email; approval alerts keep one channel on).
 *   - Your access, Log out.
 *
 * Nothing is saved to a server yet — changes live in this component's state.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import {
  SA_ACCESS,
  SA_ALERT_CHANNELS,
  SA_ALERT_DEFAULTS,
  SA_ALERT_TYPES,
  SA_PROFILE,
  SA_PROFILE_BADGES,
  SA_PROFILE_FIELDS,
  SA_PROFILE_META,
  SA_SESSIONS,
  SUPER,
} from "@/app/data/super-admin";
import { useSuperAdmin } from "../SuperAdminContext";
import { SaMain, Switch, abtn } from "../ui";

export function SuperProfileView() {
  const toast = useToast();
  const { pendingCount } = useSuperAdmin();
  const [saved, setSaved] = useState(SA_PROFILE);
  const [draft, setDraft] = useState(null); // null = viewing, object = editing
  const [justSaved, setJustSaved] = useState(false);
  const [tfa, setTfa] = useState(true);
  const [others, setOthers] = useState(true); // other devices still logged in
  const [alerts, setAlerts] = useState(SA_ALERT_DEFAULTS);

  const editing = !!draft;
  const f = draft || saved;
  const initials = f.name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const sessions = SA_SESSIONS.filter((s) => s.current || others);
  // "Pending for me" follows the live approvals count.
  const badges = SA_PROFILE_BADGES.map((b) => (b.label === "Pending for me" ? { ...b, value: String(pendingCount) } : b));

  function flip(type, i) {
    const row = alerts[type.k].slice();
    row[i] = row[i] ? 0 : 1;
    // Approval alerts can't be fully turned off.
    if (type.locked && !row.some(Boolean)) {
      toast(`“${type.label}” needs at least one channel on.`);
      return;
    }
    setAlerts((a) => ({ ...a, [type.k]: row }));
    setJustSaved(false);
  }

  return (
    <SaMain gap={20}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="m-0 font-display text-[26px] font-bold leading-tight sm:text-[30px]">My profile</h1>
          <span className="text-sm text-slate-600">Your login, contact details, security and alerts at CARNEX.</span>
        </div>
        {justSaved && (
          <span role="status" className="rounded-full bg-blue-100 px-3 py-2 text-[13px] font-bold text-blue-900">
            ✓ Changes saved
          </span>
        )}
      </div>

      {/* Summary */}
      <section aria-label="Profile summary" className="flex flex-wrap items-center gap-5 rounded-2xl bg-navy px-5 py-[22px] text-white sm:px-6">
        <span
          aria-hidden="true"
          className="flex size-[72px] flex-none items-center justify-center rounded-full border-2 border-brand-soft bg-navy-line font-display text-[28px] font-bold text-brand-soft"
        >
          {initials}
        </span>
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
          <b className="font-display text-[22px]">{f.name}</b>
          <span className="text-sm text-slate-300">{f.role} · CARNEX</span>
          <span className="text-[13px] text-slate-300">Super admin · member since {SA_PROFILE_META.since}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {badges.map((b) => (
            <span key={b.label} className="flex min-w-[110px] flex-col gap-0.5 rounded-xl border border-navy-line bg-navy-raised px-3.5 py-2.5">
              <span className="text-xs text-slate-300">{b.label}</span>
              <b className="text-[15px]" style={{ color: b.c }}>
                {b.value}
              </b>
            </span>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-start gap-4">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
          {/* Personal details */}
          <section aria-label="Personal details" className="flex flex-col gap-3.5 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h2 className="m-0 text-lg font-bold">Personal details</h2>
              {!editing ? (
                <button
                  type="button"
                  onClick={() => {
                    setDraft({ ...saved });
                    setJustSaved(false);
                  }}
                  className={`${abtn.outline} min-h-10 px-4`}
                >
                  Edit
                </button>
              ) : (
                <span className="flex gap-2">
                  <button type="button" onClick={() => setDraft(null)} className={`${abtn.ghost} min-h-10 px-3.5`}>
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSaved({ ...draft, name: draft.name.trim() || saved.name });
                      setDraft(null);
                      setJustSaved(true);
                    }}
                    className={`${abtn.primary} min-h-10 px-4`}
                  >
                    Save changes
                  </button>
                </span>
              )}
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
              {SA_PROFILE_FIELDS.map((x) => {
                const rw = editing && !x.lock;
                const id = `sa-profile-${x.k}`;
                return (
                  <div key={x.k} className="flex flex-col gap-1.5 text-xs font-bold tracking-[0.5px] text-slate-600">
                    <label htmlFor={rw ? id : undefined}>{x.label}</label>
                    {rw ? (
                      <input
                        id={id}
                        type={x.type}
                        value={f[x.k]}
                        onChange={(e) => setDraft((d) => ({ ...d, [x.k]: e.target.value }))}
                        className="h-[42px] rounded-[10px] border border-slate-300 px-3 text-[15px] font-medium tracking-normal text-navy outline-none focus:border-navy"
                      />
                    ) : (
                      <span className="flex min-h-[42px] flex-wrap items-center gap-2 break-all text-[15px] font-medium tracking-normal text-navy">
                        {f[x.k]}
                        {x.verified && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-900">Verified</span>}
                      </span>
                    )}
                    <span className="text-xs font-medium tracking-normal text-slate-500">{x.hint}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Login & security */}
          <section id="security" aria-label="Login and security" className="flex scroll-mt-6 flex-col gap-1 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
            <h2 className="m-0 mb-2 text-lg font-bold">Login &amp; security</h2>
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 py-3">
              <span className="flex flex-col gap-0.5">
                <b className="text-[15px]">Password</b>
                <span className="text-[13px] text-slate-600">Last changed {SA_PROFILE_META.passwordChanged}</span>
              </span>
              <button type="button" onClick={() => toast("A password reset link has been sent to your work email.")} className={`${abtn.outline} min-h-10 px-3.5`}>
                Change password
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 py-3">
              <span className="flex flex-col gap-0.5">
                <b className="text-[15px]">Two-step verification</b>
                <span className="text-[13px] text-slate-600">{tfa ? "On · OTP on your mobile at every new login" : "Off · turn on to protect bookings and payouts"}</span>
              </span>
              <Switch on={tfa} onToggle={() => setTfa((v) => !v)} label="Two-step verification" w={52} h={30} />
            </div>
            <div className="flex flex-col gap-2 border-t border-slate-200 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <b className="text-[15px]">Where you’re logged in</b>
                {others && (
                  <button
                    type="button"
                    onClick={() => {
                      setOthers(false);
                      toast("Logged out of all other devices.");
                    }}
                    className={`${abtn.danger} min-h-9 rounded-lg px-3 !text-[13px]`}
                  >
                    Log out other devices
                  </button>
                )}
              </div>
              {sessions.map((se) => (
                <div key={se.dev} className="flex items-center justify-between gap-2.5 rounded-[10px] bg-slate-50 px-3 py-2.5 text-sm">
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <b>{se.dev}</b>
                    <span className="text-xs text-slate-600">{se.where}</span>
                  </span>
                  <span className="whitespace-nowrap text-xs font-bold" style={{ color: se.current ? "#1E3A8A" : "#475569" }}>
                    {se.when}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          {/* Alerts */}
          <section aria-label="Alerts" className="flex flex-col gap-2.5 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
            <div className="flex flex-col gap-0.5">
              <h2 className="m-0 text-lg font-bold">Alerts</h2>
              <span className="text-[13px] text-slate-600">What we notify you about, and where.</span>
            </div>
            <div className="grid grid-cols-[1fr_repeat(3,44px)] items-center gap-1.5 text-[11px] font-bold tracking-[0.5px] text-slate-600">
              <span />
              {SA_ALERT_CHANNELS.map((c) => (
                <span key={c} className="text-center">
                  {c.toUpperCase()}
                </span>
              ))}
            </div>
            {SA_ALERT_TYPES.map((type) => (
              <div key={type.k} className="grid grid-cols-[1fr_repeat(3,44px)] items-center gap-1.5 border-t border-slate-200 py-2">
                <span className="text-sm text-navy">{type.label}</span>
                {alerts[type.k].map((on, i) => (
                  <button
                    key={i}
                    type="button"
                    role="checkbox"
                    aria-checked={!!on}
                    aria-label={`${type.label} by ${SA_ALERT_CHANNELS[i]}`}
                    onClick={() => flip(type, i)}
                    className="size-6 cursor-pointer justify-self-center rounded-md border-2 p-0 text-[13px] font-bold leading-none text-white"
                    style={{ background: on ? "#0B192C" : "#FFFFFF", borderColor: on ? "#0B192C" : "#CBD5E1" }}
                  >
                    {on ? "✓" : ""}
                  </button>
                ))}
              </div>
            ))}
            <span className="text-xs text-slate-500">Approval alerts can’t be fully turned off — at least one channel stays on.</span>
          </section>

          {/* Access */}
          <section aria-label="Role and access" className="flex flex-col gap-2.5 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="m-0 text-lg font-bold">Your access</h2>
              <span className="rounded-full bg-blue-100 px-2.5 py-[3px] text-xs font-bold text-blue-900">{f.role}</span>
            </div>
            {SA_ACCESS.map((a) => (
              <div key={a.t} className="flex justify-between gap-2.5 text-sm">
                <span className="text-slate-700">{a.t}</span>
                <b className="text-right" style={{ color: a.fg }}>
                  {a.v}
                </b>
              </div>
            ))}
            <span className="text-xs text-slate-500">Your own role can only be changed by another Super admin.</span>
          </section>

          <section aria-label="Account" className="flex flex-col gap-2.5 rounded-[14px] bg-white px-4 py-[18px] sm:px-[22px]">
            <Link
              href={SUPER.login}
              className="flex min-h-11 items-center justify-center rounded-[10px] border border-red-700 text-sm font-bold text-red-700 no-underline hover:bg-red-50 hover:text-red-700"
            >
              Log out
            </Link>
          </section>
        </div>
      </div>
    </SaMain>
  );
}
