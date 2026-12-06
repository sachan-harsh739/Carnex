import Link from "next/link";

/**
 * Internal link used across the site. Every route in the design now has a
 * page, so this is a thin wrapper over next/link; same-page hashes use <a>.
 * `label` is kept for callers that still pass it (accessible name fallback).
 */
export function SmartLink({ href, label, children, ...props }) {
  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
