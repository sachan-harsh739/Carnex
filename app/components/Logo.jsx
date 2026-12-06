import { BRAND } from "@/app/data/home";

/**
 * Two-tone wordmark: first word in `firstClass`, second word in `secondClass`
 * (brand orange by default; the Admin sidebar uses the darker orange).
 */
export function Wordmark({ className = "", firstClass = "text-white", secondClass = "text-brand" }) {
  return (
    <span className={`font-display font-bold ${className}`}>
      <span className={firstClass}>{BRAND.first}</span>
      <span className={secondClass}>{BRAND.second}</span>
    </span>
  );
}
