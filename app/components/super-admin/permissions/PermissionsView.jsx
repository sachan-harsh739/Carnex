"use client";

/*
 * "Permissions" — who can see and do what.
 *
 *   Role matrix tab:
 *     - Scope: "CARNEX team" or "Dealer accounts".
 *     - Click a cell to cycle — → View → Edit → Approve. Changed cells get an
 *       orange border. Locked roles (Super admin, Dealer owner) can't change.
 *   CARNEX team tab:
 *     - Search by name or email, change a member's role (not your own),
 *       "+ Invite team member" opens a small form.
 *
 *   Any change shows the sticky orange bar: "Discard" or "Submit for approval"
 *   (mock — the blue "Sent to Ritu Sharma" note appears).
 *
 * Later: submit → POST /api/super-admin/permissions/change-requests.
 */

import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminModal, CloseButton } from "@/app/components/admin/Drawer";
import {
  DEALER_ACCOUNTS_NOTE,
  INVITE_CITIES,
  LEVELS,
  LEVEL_LEGEND,
  LEVEL_STYLE,
  PERMISSION_MATRIX,
  PERMISSION_SCOPES,
  PERMISSION_VIEWS,
  ROLE_AVATAR,
  TEAM,
  TEAM_ROLES,
} from "@/app/data/super-admin";
import { SaHeading, SaMain, SearchInput, sbtn } from "../ui";

export function PermissionsView() {
  const toast = useToast();
  const [view, setView] = useState("matrix");
  const [scope, setScope] = useState("carnex");
  const [edits, setEdits] = useState({}); // "scope:feature:role" → level
  const [roleEdits, setRoleEdits] = useState({}); // member id → new role
  const [submitted, setSubmitted] = useState(false);
  const [q, setQ] = useState("");
  const [invited, setInvited] = useState([]); // members invited in this session
  const [inviteOpen, setInviteOpen] = useState(false);

  const changeCount = Object.keys(edits).length + Object.keys(roleEdits).length;
  const team = [...TEAM, ...invited];
  const viewTabs = PERMISSION_VIEWS.map((v) => (v.id === "people" ? { ...v, label: `CARNEX team (${team.length})` } : v));

  return (
    <SaMain gap={18}>
      <SaHeading title="Permissions" sub="Who can see and do what — for the CARNEX team and for dealer accounts.">
        <div role="tablist" aria-label="View" className="flex gap-1 rounded-[10px] bg-white p-1">
          {viewTabs.map((t) => {
            const on = view === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setView(t.id)}
                className={`min-h-[38px] cursor-pointer rounded-lg border-0 px-4 text-sm font-semibold transition-colors ${
                  on ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </SaHeading>

      {changeCount > 0 && (
        <div className="sticky top-0 z-[5] flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-orange-200 bg-cream px-4 py-3">
          <span className="text-sm">
            <b>{changeCount} unsaved change(s)</b> · permission changes need a second Super Admin’s approval and are written to the audit log.
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setEdits({});
                setRoleEdits({});
              }}
              className={`${sbtn.smGhost} min-h-[38px] px-3.5`}
            >
              Discard
            </button>
            <button
              type="button"
              onClick={() => {
                setEdits({});
                setRoleEdits({});
                setSubmitted(true);
              }}
              className={`${sbtn.smPrimary} min-h-[38px] px-3.5`}
            >
              Submit for approval
            </button>
          </div>
        </div>
      )}
      {submitted && (
        <div role="status" className="rounded-xl bg-blue-100 px-4 py-3 text-sm font-semibold text-blue-900">
          ✓ Sent to Ritu Sharma (Super admin) for approval. Changes apply once approved.
        </div>
      )}

      {view === "matrix" ? (
        <Matrix
          scope={scope}
          setScope={setScope}
          edits={edits}
          setEdits={(e) => {
            setEdits(e);
            setSubmitted(false);
          }}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <SearchInput label="Search people" placeholder="Name or email" value={q} onChange={setQ} className="flex-[1_1_280px]" />
            <button type="button" onClick={() => setInviteOpen(true)} className={`${sbtn.primary} min-h-11 px-4`}>
              + Invite team member
            </button>
          </div>
          <People
            team={team}
            q={q}
            roleEdits={roleEdits}
            setRoleEdits={(r) => {
              setRoleEdits(r);
              setSubmitted(false);
            }}
          />
          <div className="rounded-[14px] bg-white px-4 py-3.5 text-[13px] text-slate-600">
            Dealer accounts ({DEALER_ACCOUNTS_NOTE.owners} owners, {DEALER_ACCOUNTS_NOTE.staff} staff) are managed by each dealer owner from their Showroom &amp;
            staff settings. The <b>Dealer accounts</b> matrix sets the most a dealer owner can give their staff.
          </div>
        </>
      )}

      {inviteOpen && (
        <InviteDialog
          onClose={() => setInviteOpen(false)}
          onInvite={(m) => {
            setInvited((list) => [...list, m]);
            setInviteOpen(false);
            toast(`Invite sent to ${m.email}. The new role needs a second Super Admin’s approval.`);
          }}
        />
      )}
    </SaMain>
  );
}

/* ---------- Role matrix ---------- */

function Matrix({ scope, setScope, edits, setEdits }) {
  const S = PERMISSION_MATRIX[scope];
  const cols = `minmax(220px, 1.6fr) repeat(${S.roles.length}, minmax(110px, 1fr))`;

  function cycle(key, cur, base) {
    const next = LEVELS[(LEVELS.indexOf(cur) + 1) % LEVELS.length];
    const e = { ...edits };
    if (next === base) delete e[key];
    else e[key] = next;
    setEdits(e);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div role="tablist" aria-label="Scope" className="flex flex-wrap gap-1.5">
          {PERMISSION_SCOPES.map((s) => {
            const on = scope === s.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setScope(s.id)}
                className={`min-h-10 cursor-pointer rounded-[10px] border px-3.5 text-sm font-semibold transition-colors ${
                  on ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-navy hover:border-navy"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
          <span>Click a cell to change:</span>
          {LEVEL_LEGEND.map((l) => (
            <span key={l.k} className="inline-flex items-center gap-1.5">
              <span className="min-w-[58px] rounded-md py-[3px] text-center font-bold" style={{ background: LEVEL_STYLE[l.k].bg, color: LEVEL_STYLE[l.k].fg }}>
                {LEVEL_STYLE[l.k].t}
              </span>
              {l.d}
            </span>
          ))}
        </div>
      </div>

      <section aria-label="Permission matrix" className="relative overflow-x-auto rounded-2xl bg-white">
        <div className="grid min-w-[900px]" style={{ gridTemplateColumns: cols }}>
          <div className="sticky left-0 z-[1] bg-navy px-[18px] py-3.5 text-[13px] font-bold text-white">Feature</div>
          {S.roles.map((r) => (
            <div key={r.id} className="flex flex-col items-center gap-0.5 bg-navy px-2 py-2.5 text-center text-white">
              <b className="text-[13px]">{r.name}</b>
              <span className="text-[11px] text-slate-300">{r.people}</span>
            </div>
          ))}

          {S.groups.map((g) => (
            <div key={g.group} className="contents">
              <div className="col-span-full border-t border-slate-200 bg-slate-50 px-[18px] pb-1.5 pt-2.5 text-[11px] font-bold tracking-[1px] text-slate-500">
                {g.group}
              </div>
              {g.features.map((f) => (
                <div key={f.id} className="contents">
                  <div className="sticky left-0 z-[1] flex flex-col gap-0.5 border-t border-slate-100 bg-white px-[18px] py-2.5">
                    <span className="text-sm font-semibold">{f.name}</span>
                    {f.note && <span className="text-[11px] text-slate-500">{f.note}</span>}
                  </div>
                  {S.roles.map((r, i) => {
                    const key = `${scope}:${f.id}:${r.id}`;
                    const base = f.levels[i];
                    const cur = edits[key] || base;
                    const L = LEVEL_STYLE[cur];
                    const changed = cur !== base;
                    return (
                      <div key={r.id} className="flex items-center justify-center border-t border-slate-100 p-1.5">
                        <button
                          type="button"
                          disabled={!!r.locked}
                          onClick={() => cycle(key, cur, base)}
                          aria-label={`${r.name} · ${f.name}: ${L.t}`}
                          title={r.locked ? `${r.name} is locked to full access` : "Click to change"}
                          className={`min-h-8 min-w-[74px] rounded-lg border-2 text-xs font-bold ${r.locked ? "cursor-not-allowed" : "cursor-pointer"}`}
                          style={{ background: L.bg, color: L.fg, borderColor: changed ? "#FF5500" : L.bd }}
                        >
                          {L.t}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <span className="text-xs text-slate-500">{S.note}</span>
    </>
  );
}

/* ---------- CARNEX team cards ---------- */

function People({ team, q, roleEdits, setRoleEdits }) {
  const query = q.trim().toLowerCase();
  const list = team.filter((p) => !query || `${p.name} ${p.email}`.toLowerCase().includes(query));

  return (
    <section aria-label="CARNEX team" className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-3">
      {list.map((p) => {
        const role = roleEdits[p.id] || p.role;
        const changed = role !== p.role;
        const av = ROLE_AVATAR[role];
        const active = p.status === "Active";
        return (
          <article key={p.id} className="flex flex-col gap-2.5 rounded-[14px] border border-slate-200 bg-white px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex size-[42px] flex-none items-center justify-center rounded-full font-bold" style={{ background: av.bg, color: av.fg }}>
                {p.i}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <b className="text-[15px]">{p.name}</b>
                <span className="truncate text-xs text-slate-600">
                  {p.email} · {p.city}
                </span>
              </div>
              <span
                className="rounded-full px-2 py-[3px] text-[11px] font-bold"
                style={active ? { background: "#DBEAFE", color: "#1E3A8A" } : { background: "#FFF7ED", color: "#9A3412" }}
              >
                {p.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-2.5">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                Role
                <select
                  value={role}
                  disabled={!!p.self}
                  title={p.self ? "Your own role can only be changed by another Super admin" : undefined}
                  onChange={(e) => {
                    const r = { ...roleEdits };
                    if (e.target.value === p.role) delete r[p.id];
                    else r[p.id] = e.target.value;
                    setRoleEdits(r);
                  }}
                  className="h-9 cursor-pointer rounded-lg border border-slate-300 bg-white px-2 text-[13px] font-semibold text-navy disabled:cursor-not-allowed disabled:bg-slate-50"
                >
                  {TEAM_ROLES.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <span className="text-xs text-slate-600">
                2-step {p.tfa} · last active {p.seen}
              </span>
              {changed && <span className="text-xs font-bold text-brand-dark">changed · needs approval</span>}
            </div>
          </article>
        );
      })}
      {list.length === 0 && <p className="m-0 rounded-[14px] bg-white px-4 py-5 text-sm text-slate-600">No team member matches “{q}”.</p>}
    </section>
  );
}

/* ---------- Invite form ---------- */

function InviteDialog({ onClose, onInvite }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Support");
  const [city, setCity] = useState(INVITE_CITIES[1]);
  const valid = name.trim() && /^\S+@\S+\.\S+$/.test(email.trim());
  const field = "h-11 rounded-[10px] border border-slate-300 px-3 text-[15px] font-medium text-navy outline-none focus:border-navy";
  const lab = "flex flex-col gap-1.5 text-xs font-bold tracking-[0.5px] text-slate-600";

  return (
    <AdminModal label="Invite team member" width={480} onClose={onClose}>
      <header className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <b className="font-display text-xl">Invite team member</b>
          <span className="text-[13px] text-slate-300">They get an email link to set a password and turn on 2-step verification.</span>
        </div>
        <CloseButton onClick={onClose} />
      </header>
      <form
        className="flex flex-col gap-3.5 overflow-y-auto px-5 py-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          const clean = name.trim();
          onInvite({
            id: `inv-${Date.now()}`,
            i: clean[0].toUpperCase(),
            name: clean,
            email: email.trim(),
            city,
            role,
            tfa: "Off",
            seen: "Invite sent today",
            status: "Invited",
          });
        }}
      >
        <label className={lab}>
          FULL NAME
          <input value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="off" />
        </label>
        <label className={lab}>
          WORK EMAIL
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@carnex.in" className={field} autoComplete="off" />
        </label>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-3.5">
          <label className={lab}>
            ROLE
            <select value={role} onChange={(e) => setRole(e.target.value)} className={`${field} cursor-pointer bg-white`}>
              {TEAM_ROLES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className={lab}>
            CITY
            <select value={city} onChange={(e) => setCity(e.target.value)} className={`${field} cursor-pointer bg-white`}>
              {INVITE_CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className={`${sbtn.ghost} min-h-11 px-4`}>
            Cancel
          </button>
          <button type="submit" disabled={!valid} className={`${sbtn.primary} min-h-11 px-4`}>
            Send invite
          </button>
        </div>
      </form>
    </AdminModal>
  );
}
