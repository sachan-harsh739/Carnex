"use client";

/*
 * "Cities & service areas".
 *
 *   - City cards: Noida (live), Ghaziabad (preparing, checklist, "Go live"
 *     stays blocked until all 5 checks pass), Gurugram (draft).
 *   - "+ Add city", "Edit service area" and "Start setup" open small forms.
 *   - Noida pincode table + "Upload pincode list".
 *
 * Frontend only: forms update this page's state and show a toast.
 * Later: POST /api/super-admin/cities, PATCH /api/super-admin/cities/:id.
 */

import { useRef, useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminModal, CloseButton } from "@/app/components/admin/Drawer";
import { CITIES, CITY_TONES, COVERAGE_TONES, NOIDA_PINCODES, PINCODE_NOTE } from "@/app/data/super-admin";
import { Chip, SaHeading, SaMain, sbtn } from "../ui";

export function CitiesView() {
  const toast = useToast();
  const [cities, setCities] = useState(CITIES);
  const [dialog, setDialog] = useState(null); // { kind: "add" | "edit" | "setup", city? }
  const fileRef = useRef(null);

  return (
    <SaMain gap={20}>
      <SaHeading title="Cities & service areas">
        <button type="button" onClick={() => setDialog({ kind: "add" })} className={`${sbtn.primary} min-h-11 px-4`}>
          + Add city
        </button>
      </SaHeading>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3.5">
        {cities.map((c) => {
          const tone = CITY_TONES[c.tone];
          const ready = c.checklist ? c.checklist.filter((x) => x.done).length : 0;
          const border = c.tone === "live" ? "border-2 border-navy" : c.tone === "draft" ? "border border-dashed border-slate-300" : "";
          return (
            <article key={c.id} aria-label={c.name} className={`flex flex-col gap-2.5 rounded-2xl bg-white p-5 ${border}`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="m-0 text-[19px] font-bold">{c.name}</h2>
                <Chip bg={tone.bg} fg={tone.fg}>
                  {c.status}
                </Chip>
              </div>
              <span className="text-sm text-slate-600">{c.line}</span>

              {c.facts && (
                <dl className="m-0 grid grid-cols-[1fr_auto] gap-1.5 text-sm">
                  {c.facts.map((f) => (
                    <div key={f.dt} className="contents">
                      <dt className="text-slate-600">{f.dt}</dt>
                      <dd className="m-0 font-semibold">{f.dd}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {c.checklist && (
                <>
                  <div role="img" aria-label={`${c.progress} percent ready`} className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full bg-brand" style={{ width: `${c.progress}%` }} />
                  </div>
                  <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-sm">
                    {c.checklist.map((x) => (
                      <li key={x.t} className={x.done ? "" : "font-semibold text-rust"}>
                        {x.done ? "✓" : "○"} {x.t}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    disabled={ready < c.checklist.length}
                    onClick={() => toast(`${c.name} is live.`)}
                    className="min-h-11 rounded-[10px] border-0 bg-slate-200 text-sm font-semibold text-slate-600 disabled:cursor-not-allowed"
                  >
                    {ready < c.checklist.length ? "Go live (blocked)" : "Go live"}
                  </button>
                </>
              )}

              {c.tone === "live" && (
                <button type="button" onClick={() => setDialog({ kind: "edit", city: c })} className={linkBtn}>
                  Edit service area
                </button>
              )}
              {c.tone === "draft" && (
                <button type="button" onClick={() => setDialog({ kind: "setup", city: c })} className={linkBtn}>
                  Start setup
                </button>
              )}
            </article>
          );
        })}
      </div>

      <section aria-label="Noida service pincodes and coverage" className="rounded-[14px] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 pb-3 pt-5 sm:px-6">
          <h2 className="m-0 text-lg font-bold">Noida — service pincodes &amp; coverage</h2>
          <button type="button" onClick={() => fileRef.current?.click()} className={`${sbtn.smGhost} min-h-10 px-3.5`}>
            Upload pincode list
          </button>
          {/* Hidden file picker: the file is only read for its name (no upload yet). */}
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.xlsx,.txt"
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) toast(`“${f.name}” received — pincodes will be checked before they go live.`);
              e.target.value = "";
            }}
          />
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th scope="col" className="px-6 py-3">
                  Pincode
                </th>
                <th scope="col" className="p-3">
                  Area
                </th>
                <th scope="col" className="p-3 text-right">
                  Dealers serving
                </th>
                <th scope="col" className="p-3 text-right">
                  Bookings · 30d
                </th>
                <th scope="col" className="px-6 py-3">
                  Coverage
                </th>
              </tr>
            </thead>
            <tbody>
              {NOIDA_PINCODES.map((p, i) => (
                <tr key={p.pin} className={`border-t border-slate-200 ${i % 2 ? "bg-slate-50" : ""}`}>
                  <td className="px-6 py-3 font-semibold">{p.pin}</td>
                  <td className="p-3">{p.area}</td>
                  <td className="p-3 text-right">{p.dealers}</td>
                  <td className="p-3 text-right">{p.bookings}</td>
                  <td className="px-6 py-3">
                    <Chip bg={COVERAGE_TONES[p.tone].bg} fg={COVERAGE_TONES[p.tone].fg}>
                      {p.coverage}
                    </Chip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 px-4 pb-5 pt-3 text-[13px] text-slate-600 sm:px-6">{PINCODE_NOTE}</p>
      </section>

      {dialog && (
        <CityDialog
          dialog={dialog}
          onClose={() => setDialog(null)}
          onSave={(result) => {
            if (dialog.kind === "add") {
              setCities((list) => [
                ...list,
                { id: `city-${Date.now()}`, name: result.name, status: "DRAFT", tone: "draft", line: "Readiness 0 of 5 · waitlist 0 buyers" },
              ]);
              toast(`${result.name} added as a draft city.`);
            } else if (dialog.kind === "setup") {
              setCities((list) =>
                list.map((c) =>
                  c.id === dialog.city.id
                    ? {
                        ...c,
                        status: "PREPARING",
                        tone: "preparing",
                        line: "Launch readiness 0 of 5",
                        progress: 4,
                        checklist: [
                          { t: "Reference prices loaded", done: false },
                          { t: "RTO & road-tax rates set", done: false },
                          { t: "Support hours covered", done: false },
                          { t: "3+ verified showrooms per brand (0 of 3)", done: false },
                          { t: `City admin assigned${result.admin ? ` (${result.admin})` : ""}`, done: !!result.admin },
                        ],
                      }
                    : c
                )
              );
              toast(`Setup started for ${dialog.city.name}.`);
            } else {
              toast(`Service area for ${dialog.city.name} sent for approval.`);
            }
            setDialog(null);
          }}
        />
      )}
    </SaMain>
  );
}

const linkBtn = "self-start cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark";

/* One dialog for "+ Add city", "Edit service area" and "Start setup". */
function CityDialog({ dialog, onClose, onSave }) {
  const { kind, city } = dialog;
  const [name, setName] = useState("");
  const [pins, setPins] = useState(kind === "edit" ? NOIDA_PINCODES.map((p) => p.pin).join(", ") : "");
  const [admin, setAdmin] = useState("");
  const title = kind === "add" ? "Add city" : kind === "edit" ? `Edit service area · ${city.name}` : `Start setup · ${city.name}`;
  const valid = kind === "add" ? name.trim().length > 1 : kind === "edit" ? pins.trim().length > 0 : true;
  const field = "rounded-[10px] border border-slate-300 px-3 text-[15px] font-medium text-navy outline-none focus:border-navy";
  const lab = "flex flex-col gap-1.5 text-xs font-bold tracking-[0.5px] text-slate-600";

  return (
    <AdminModal label={title} width={500} onClose={onClose}>
      <header className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
        <b className="min-w-0 flex-1 font-display text-xl">{title}</b>
        <CloseButton onClick={onClose} />
      </header>
      <form
        className="flex flex-col gap-3.5 overflow-y-auto px-5 py-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) onSave({ name: name.trim(), pins, admin: admin.trim() });
        }}
      >
        {kind === "add" && (
          <label className={lab}>
            CITY NAME
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Faridabad" className={`${field} h-11`} />
            <span className="font-medium tracking-normal text-slate-500">New cities start as a draft and stay hidden from buyers.</span>
          </label>
        )}
        {kind === "edit" && (
          <label className={lab}>
            SERVICE PINCODES
            <textarea rows={4} value={pins} onChange={(e) => setPins(e.target.value)} className={`${field} resize-y py-2.5 leading-normal`} />
            <span className="font-medium tracking-normal text-slate-500">{PINCODE_NOTE}</span>
          </label>
        )}
        {kind === "setup" && (
          <label className={lab}>
            CITY ADMIN (OPTIONAL)
            <input value={admin} onChange={(e) => setAdmin(e.target.value)} placeholder="Name of the city admin" className={`${field} h-11`} />
            <span className="font-medium tracking-normal text-slate-500">The launch checklist (5 steps) starts after this.</span>
          </label>
        )}
        <div className="flex flex-wrap justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className={`${sbtn.ghost} min-h-11 px-4`}>
            Cancel
          </button>
          <button type="submit" disabled={!valid} className={`${sbtn.primary} min-h-11 px-4`}>
            {kind === "add" ? "Add city" : kind === "edit" ? "Submit for approval" : "Start setup"}
          </button>
        </div>
      </form>
    </AdminModal>
  );
}
