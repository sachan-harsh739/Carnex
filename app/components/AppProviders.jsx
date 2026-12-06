"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CircleCheck, X } from "lucide-react";
import { LOCATIONS } from "@/app/data/home";

/* ---------- Toast ---------- */

const ToastContext = createContext(() => {});

export function useToast() {
  return useContext(ToastContext);
}

/* ---------- Location (shared by header + "Popular cars in …") ---------- */

const LocationContext = createContext({ location: LOCATIONS[0], setLocation: () => {} });

export function useLocation() {
  return useContext(LocationContext);
}

export function AppProviders({ children }) {
  const [toast, setToast] = useState(null);
  const [location, setLocation] = useState(LOCATIONS[0]);
  const timer = useRef(null);

  const showToast = useCallback((message) => {
    clearTimeout(timer.current);
    setToast({ message, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={showToast}>
      <LocationContext.Provider value={{ location, setLocation }}>
        {children}
        <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50">
          {toast && (
            <div
              key={toast.id}
              role="status"
              className="animate-toast-in pointer-events-auto absolute left-1/2 flex w-[min(92vw,440px)] items-start gap-3 rounded-xl bg-navy px-4 py-3 text-sm text-white shadow-[0_18px_40px_rgba(11,25,44,0.35)]"
            >
              <CircleCheck className="mt-0.5 size-5 flex-none text-brand" aria-hidden="true" />
              <span className="flex-1 leading-relaxed">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss"
                className="-m-1 rounded-md p-1 text-slate-400 transition-colors hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </LocationContext.Provider>
    </ToastContext.Provider>
  );
}
