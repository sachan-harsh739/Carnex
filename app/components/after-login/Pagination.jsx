"use client";

/*
 * Pagination — "Showing 1–10 of 64 · ‹ Prev 1 2 3 … 7 Next › · Rows per page".
 *
 * Reusable: the parent passes the current `page`, `perPage`, `total` and
 * callbacks, so the parent decides what data to show for each page.
 * (With an API, the parent would fetch `?page=…&limit=…` when these change.)
 */

const base =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-sm font-semibold transition-colors";

/* Build the list of page buttons: 1 2 3 … 7 (with "…" gaps). */
function pageList(page, pages) {
  if (pages <= 5) return Array.from({ length: pages }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, page - 1, page, page + 1, pages].filter((p) => p >= 1 && p <= pages));
  const sorted = [...set].sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…" + p); // unique key for each gap
    out.push(p);
  });
  return out;
}

export function Pagination({ page, perPage, total, noun = "items", onPage, onPerPage, perPageOptions = [10, 25, 50], perPageLabel = "Rows per page", className = "mt-1 border-t border-slate-200 pt-3.5" }) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);

  return (
    <nav aria-label="Pagination" className={`flex flex-wrap items-center justify-between gap-3 ${className}`}>
      <span className="text-[13px] text-slate-600">
        Showing <b className="text-navy">{from}–{to}</b> of <b className="text-navy">{total}</b> {noun}
      </span>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          aria-label="Previous page"
          className={`${base} cursor-pointer border-slate-300 bg-white text-navy disabled:cursor-default disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400`}
        >
          ‹ Prev
        </button>
        {pageList(page, pages).map((p) =>
          typeof p === "string" ? (
            <span key={p} aria-hidden="true" className="px-1 text-slate-600">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPage(p)}
              aria-current={p === page ? "page" : undefined}
              aria-label={`Page ${p}`}
              className={`${base} cursor-pointer ${p === page ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-navy hover:border-navy"}`}
            >
              {p}
            </button>
          )
        )}
        <button
          type="button"
          disabled={page >= pages}
          onClick={() => onPage(page + 1)}
          aria-label="Next page"
          className={`${base} cursor-pointer border-slate-300 bg-white text-navy disabled:cursor-default disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400`}
        >
          Next ›
        </button>
      </div>

      {onPerPage && (
        <label className="flex items-center gap-2 text-[13px] text-slate-600">
          {perPageLabel}
          <select
            value={perPage}
            onChange={(e) => onPerPage(Number(e.target.value))}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-[13px] font-semibold text-navy"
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
