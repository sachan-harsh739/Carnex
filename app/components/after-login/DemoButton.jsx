"use client";

/*
 * DemoButton — a button for actions that need the backend (PDF downloads,
 * etc.). For now it only shows a short message so the UI still responds.
 * Lets server components use a clickable button without becoming client
 * components themselves.
 */

import { useToast } from "@/app/components/AppProviders";

export function DemoButton({ message = "This needs the backend — preview only.", className = "", children }) {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast(message)} className={className}>
      {children}
    </button>
  );
}
