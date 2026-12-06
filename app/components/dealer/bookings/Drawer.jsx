"use client";

/*
 * Drawer — a panel that slides in from the right over a dark backdrop.
 * Used by the buyer chat and the allocation letter.
 *
 * Closes on: the panel's own close buttons, the Escape key, or a click on
 * the dark backdrop. While open, the page behind it doesn't scroll.
 */

import { useEffect } from "react";

export function Drawer({ label, width = 460, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // stop the page behind from scrolling
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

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

/* Navy close "×" button used in drawer headers. */
export function DrawerClose({ onClick, label = "Close" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      autoFocus
      className="size-10 flex-none cursor-pointer rounded-[10px] border border-slate-700 bg-transparent text-xl text-white transition-colors hover:bg-navy-line"
    >
      ×
    </button>
  );
}
