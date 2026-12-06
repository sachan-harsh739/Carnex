"use client";

/*
 * Overlays used across the Admin pages.
 *
 *   <AdminDrawer>  — panel that slides in from the right (dealer offers,
 *                    documents, customer tickets, price change).
 *   <AdminModal>   — centred dialog (document preview on the Verify page).
 *   <DrawerHeader> — the navy header with avatar, title lines and "×".
 *
 * All of them close on: their "×" button, the Escape key, or a click on the
 * dark backdrop. While open, the page behind doesn't scroll.
 */

import { useEffect } from "react";

/* Shared behaviour: Escape closes + lock the page scroll while open. */
function useOverlay(onClose) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
}

export function AdminDrawer({ label, width = 780, onClose, children }) {
  useOverlay(onClose);
  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-navy/45"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // only clicks on the backdrop itself
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="animate-drawer-in flex h-dvh max-w-full flex-col bg-white shadow-[-12px_0_32px_rgba(11,25,44,0.25)]"
        style={{ width }}
      >
        {children}
      </section>
    </div>
  );
}

export function AdminModal({ label, width = 860, onClose, children }) {
  useOverlay(onClose);
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-navy/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="animate-fade-up flex max-h-[92vh] max-w-full flex-col overflow-hidden rounded-2xl bg-white"
        style={{ width }}
      >
        {children}
      </section>
    </div>
  );
}

/* "×" close button. `dark` = on the navy header. */
export function CloseButton({ onClick, dark = true }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      autoFocus
      className={`size-10 flex-none cursor-pointer rounded-[10px] border text-xl transition-colors ${
        dark ? "border-slate-700 bg-transparent text-white hover:bg-navy-line" : "border-slate-300 bg-white text-navy hover:bg-slate-100"
      }`}
    >
      ×
    </button>
  );
}

/*
 * Navy drawer header.
 *   avatar: element in the round orange-on-navy circle (icon or initials)
 *   right:  optional status chip before the "×"
 */
export function DrawerHeader({ avatar, title, lines = [], right, onClose }) {
  return (
    <header className="flex items-center gap-3.5 bg-navy px-4 py-[18px] text-white sm:px-[22px]">
      {avatar && (
        <span aria-hidden="true" className="hidden size-[52px] flex-none items-center justify-center rounded-full bg-navy-line sm:flex">
          {avatar}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <b className="font-display text-xl">{title}</b>
        {lines.map((l, i) => (
          <span key={i} className={i === 0 ? "text-[13px] text-slate-300" : "text-xs text-slate-300"}>
            {l}
          </span>
        ))}
      </div>
      {right}
      <CloseButton onClick={onClose} />
    </header>
  );
}
