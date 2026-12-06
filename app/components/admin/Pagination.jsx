"use client";

/*
 * Pagination — "Showing 1–10 of 312 bookings  ‹ Prev 1 2 3 … 32 Next ›  Rows per page".
 *
 * Frontend only: it keeps the current page and rows-per-page in state and
 * updates the "Showing" text. The list itself is still the mock sample.
 * When the API is connected, pass `onChange({ page, perPage })` and fetch
 * that page from the server.
 *
 *   total      — total number of items (e.g. 312)
 *   noun       — "bookings", "dealers", "refund cases"…
 *   perPage    — starting rows per page
 *   perPageOptions — the "Rows per page" choices (omit to hide the select)
 *   maxButtons — how many numbered buttons to show before "…"
 *   pageCount  — force the number of pages (when the server decides it)
 *   shownOverride — text for the bold "Showing …" part instead of a range
 */

import { useState } from "react";

const btn =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed";

export function Pagination({ total, noun, perPage: startPer = 10, perPageOptions, maxButtons = 3, pageCount, shownOverride, onChange, className = "" }) {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(startPer);
  const pages = pageCount ?? Math.max(1, Math.ceil(total / perPage));

  const go = (p, per = perPage) => {
    const next = Math.min(Math.max(1, p), pageCount ?? Math.max(1, Math.ceil(total / per)));
    setPage(next);
    onChange?.({ page: next, perPage: per });
  };

  // Which numbered buttons to show: the first `maxButtons`, then "…" and the last page.
  const first = Array.from({ length: Math.min(maxButtons, pages) }, (_, i) => i + 1);
  if (page > maxButtons && page < pages) first.push(page);
  const showLast = pages > maxButtons;
  const from = (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);

  return (
    <nav aria-label="Pagination" className={`flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3.5 ${className}`}>
      <span className="text-[13px] text-slate-600">
        Showing <b className="text-navy">{shownOverride ?? `${from}–${to}`}</b> of <b className="text-navy">{Number(total).toLocaleString("en-IN")}</b> {noun}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={page === 1}
          aria-label="Previous page"
          onClick={() => go(page - 1)}
          className={`${btn} ${page === 1 ? "border-slate-200 bg-slate-100 text-slate-400" : "cursor-pointer border-slate-300 bg-white text-navy hover:border-navy"}`}
        >
          ‹ Prev
        </button>
        {first.map((p) => (
          <PageButton key={p} p={p} page={page} go={go} />
        ))}
        {showLast && (
          <>
            {pages > maxButtons + 1 && (
              <span aria-hidden="true" className="px-1 text-slate-600">
                …
              </span>
            )}
            <PageButton p={pages} page={page} go={go} />
          </>
        )}
        <button
          type="button"
          disabled={page === pages}
          aria-label="Next page"
          onClick={() => go(page + 1)}
          className={`${btn} ${page === pages ? "border-slate-200 bg-slate-100 text-slate-400" : "cursor-pointer border-slate-300 bg-white text-navy hover:border-navy"}`}
        >
          Next ›
        </button>
      </div>
      {perPageOptions && (
        <label className="flex items-center gap-2 text-[13px] text-slate-600">
          Rows per page
          <select
            value={perPage}
            onChange={(e) => {
              const per = Number(e.target.value);
              setPerPage(per);
              go(1, per);
            }}
            className="h-9 cursor-pointer rounded-lg border border-slate-300 bg-white px-2 text-[13px] font-semibold text-navy"
          >
            {perPageOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      )}
    </nav>
  );
}

function PageButton({ p, page, go }) {
  const on = p === page;
  return (
    <button
      type="button"
      aria-current={on ? "page" : undefined}
      aria-label={`Page ${p}`}
      onClick={() => go(p)}
      className={`${btn} cursor-pointer ${on ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-navy hover:border-navy"}`}
    >
      {p}
    </button>
  );
}
