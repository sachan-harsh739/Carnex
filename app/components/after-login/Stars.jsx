"use client";

/*
 * Stars — a row of 5 yellow stars.
 *   value:    how many are filled (0–5)
 *   onPick:   if given, the stars become buttons you can click (a radio group)
 *   size:     star size in px
 * Used by Rate dealer (clickable) and the dealer offer cards (read-only).
 */

const STAR_PATH = "M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z";

function Star({ filled, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={STAR_PATH} fill={filled ? "var(--color-star)" : "#E2E8F0"} stroke={filled ? "var(--color-star-edge)" : "#CBD5E1"} strokeWidth="1" />
    </svg>
  );
}

export function Stars({ value, onPick, size = 26, label = "Rating" }) {
  const nums = [1, 2, 3, 4, 5];

  // Read-only version: just pictures, with the score for screen readers.
  if (!onPick) {
    return (
      <span role="img" aria-label={`${value} out of 5 stars`} className="inline-flex gap-0.5">
        {nums.map((n) => (
          <Star key={n} filled={n <= Math.round(value)} size={size} />
        ))}
      </span>
    );
  }

  // Clickable version: each star is a radio button.
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-0.5">
      {nums.map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star`}
          onClick={() => onPick(n)}
          className="flex cursor-pointer border-0 bg-transparent p-0.5 transition-transform hover:scale-110"
        >
          <Star filled={n <= value} size={size} />
        </button>
      ))}
    </div>
  );
}
