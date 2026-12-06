/*
 * PriceTrend — small SVG line chart of the lowest offer over 6 months.
 * Pure drawing (no state), so it works as a server or client component.
 * The last point is orange ("now"); first, last and highest get a ₹ label.
 */

const fmt = (v) => "₹" + Math.round(v).toLocaleString("en-IN");

export function PriceTrend({ trend }) {
  const { months, values, aria } = trend;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = Math.max(hi - lo, 1);

  // Convert each value to an (x, y) point inside a 600×150 drawing.
  const pts = values.map((v, i) => {
    const last = i === values.length - 1;
    const y = 120 - ((v - lo) / span) * 100;
    return {
      x: 40 + i * 104,
      y,
      month: last ? "Dec (now)" : months[i],
      color: last ? "#FF5500" : "#2563EB",
      label: i === 0 || last || v === hi ? "₹" + (v / 100000).toFixed(2) + " L" : "",
      tip: `${months[i]}: ${fmt(v)}`,
    };
  });

  return (
    <svg viewBox="0 0 600 150" width="100%" height="150" role="img" aria-label={aria} className="block overflow-visible">
      <line x1="0" y1="130" x2="600" y2="130" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="0" y1="70" x2="600" y2="70" stroke="#EEF2F6" strokeWidth="1" />
      <line x1="0" y1="10" x2="600" y2="10" stroke="#EEF2F6" strokeWidth="1" />
      <polyline points={pts.map((p) => `${p.x},${p.y.toFixed(1)}`).join(" ")} fill="none" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p) => (
        <g key={p.x}>
          <circle cx={p.x} cy={p.y} r="5" fill={p.color} stroke="#FFFFFF" strokeWidth="2">
            <title>{p.tip}</title>
          </circle>
          <text x={p.x} y="148" textAnchor="middle" fontSize="12" fill="#64748B">
            {p.month}
          </text>
          <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0B192C">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
