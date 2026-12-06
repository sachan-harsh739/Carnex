/**
 * Vector car illustration used across CARNEX (ported from the design's
 * "Car illustration (all angles)" component). Always renders at a 2:1 ratio
 * and fills the width of its container.
 */

const SIDE_TRANSFORMS = {
  left: "none",
  right: "scaleX(-1)",
  front34: "perspective(900px) rotateY(-34deg) scale(0.92)",
  rear34: "perspective(900px) scaleX(-1) rotateY(-34deg) scale(0.92)",
};

const VIEW_NAMES = {
  front: "front",
  front34: "front three-quarter",
  left: "left side",
  rear34: "rear three-quarter",
  rear: "rear",
  right: "right side",
  top: "top",
  interior: "interior dashboard",
};

function Wheel({ cx, cy, r, hub, cap }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="#0F172A" />
      <circle cx={cx} cy={cy} r={hub} fill="#94A3B8" />
      <circle cx={cx} cy={cy} r={cap} fill="#334155" />
    </>
  );
}

function Suv({ color }) {
  return (
    <>
      <ellipse cx="244" cy="218" rx="214" ry="9" fill="#0B192C" opacity="0.14" />
      <path d="M40 186 L40 138 Q42 120 64 117 L118 112 L168 72 Q176 66 190 66 L334 66 Q348 66 356 74 L398 112 L432 118 Q448 121 448 140 L448 186 Z" fill={color} stroke="#64748B" strokeWidth="1" />
      <path d="M346 76 L388 112 L292 112 L292 76 Z" fill="#1E293B" opacity="0.9" />
      <path d="M284 76 L284 112 L196 112 L196 76 Z" fill="#1E293B" opacity="0.9" />
      <path d="M188 76 L188 112 L134 112 L174 80 Q180 76 188 76 Z" fill="#1E293B" opacity="0.9" />
      <path d="M200 82 L240 82" stroke="#FFFFFF" strokeWidth="3" opacity="0.35" strokeLinecap="round" />
      <line x1="290" y1="114" x2="290" y2="170" stroke="#0B192C" strokeOpacity="0.2" strokeWidth="2" />
      <line x1="192" y1="114" x2="192" y2="170" stroke="#0B192C" strokeOpacity="0.2" strokeWidth="2" />
      <rect x="262" y="124" width="18" height="5" rx="2" fill="#0B192C" opacity="0.35" />
      <rect x="164" y="124" width="18" height="5" rx="2" fill="#0B192C" opacity="0.35" />
      <rect x="40" y="166" width="408" height="20" fill="#1E293B" opacity="0.6" />
      <path d="M430 124 L446 128 L446 138 L424 136 Z" fill="#F8FAFC" stroke="#94A3B8" />
      <rect x="40" y="124" width="10" height="16" fill="#B91C1C" />
      <Wheel cx={130} cy={186} r={32} hub={17} cap={5} />
      <Wheel cx={366} cy={186} r={32} hub={17} cap={5} />
    </>
  );
}

function Sedan({ color }) {
  return (
    <>
      <ellipse cx="242" cy="216" rx="222" ry="9" fill="#0B192C" opacity="0.14" />
      <path d="M28 186 L28 148 Q30 132 50 130 L130 124 L186 88 Q194 82 208 82 L304 82 Q318 82 328 90 L372 124 L442 130 Q456 132 456 150 L456 186 Z" fill={color} stroke="#64748B" strokeWidth="1" />
      <path d="M322 92 L360 124 L274 124 L274 92 Z" fill="#1E293B" opacity="0.9" />
      <path d="M266 92 L266 124 L156 124 L192 94 Q196 92 202 92 Z" fill="#1E293B" opacity="0.9" />
      <line x1="270" y1="126" x2="270" y2="176" stroke="#0B192C" strokeOpacity="0.2" strokeWidth="2" />
      <rect x="244" y="134" width="18" height="5" rx="2" fill="#0B192C" opacity="0.35" />
      <path d="M28 172 L456 172" stroke="#0B192C" strokeOpacity="0.15" strokeWidth="2" />
      <path d="M440 136 L456 140 L456 148 L434 146 Z" fill="#F8FAFC" stroke="#94A3B8" />
      <rect x="28" y="138" width="10" height="12" fill="#B91C1C" />
      <Wheel cx={120} cy={188} r={28} hub={15} cap={4} />
      <Wheel cx={372} cy={188} r={28} hub={15} cap={4} />
    </>
  );
}

function Hatch({ color }) {
  return (
    <>
      <ellipse cx="252" cy="216" rx="190" ry="9" fill="#0B192C" opacity="0.14" />
      <path d="M70 186 L70 126 Q72 108 92 104 L118 100 L160 70 Q168 64 182 64 L300 64 Q312 64 320 72 L356 108 L420 116 Q436 118 436 136 L436 186 Z" fill={color} stroke="#64748B" strokeWidth="1" />
      <path d="M314 74 L346 108 L262 108 L262 74 Z" fill="#1E293B" opacity="0.9" />
      <path d="M254 74 L254 108 L176 108 L176 74 Z" fill="#1E293B" opacity="0.9" />
      <path d="M168 74 L168 108 L126 108 L160 78 Q164 74 168 74 Z" fill="#1E293B" opacity="0.9" />
      <line x1="258" y1="110" x2="258" y2="172" stroke="#0B192C" strokeOpacity="0.2" strokeWidth="2" />
      <rect x="232" y="120" width="18" height="5" rx="2" fill="#0B192C" opacity="0.35" />
      <path d="M422 122 L436 126 L436 134 L416 132 Z" fill="#F8FAFC" stroke="#94A3B8" />
      <rect x="70" y="116" width="8" height="16" fill="#B91C1C" />
      <Wheel cx={136} cy={188} r={28} hub={15} cap={4} />
      <Wheel cx={362} cy={188} r={28} hub={15} cap={4} />
    </>
  );
}

const BODY = "M100 196 L100 126 Q102 108 126 104 L156 64 Q162 56 176 56 L304 56 Q318 56 324 64 L354 104 Q378 108 380 126 L380 196 Z";

function Front({ color }) {
  return (
    <>
      <ellipse cx="240" cy="218" rx="170" ry="8" fill="#0B192C" opacity="0.14" />
      <rect x="108" y="190" width="44" height="28" rx="6" fill="#0F172A" />
      <rect x="328" y="190" width="44" height="28" rx="6" fill="#0F172A" />
      <path d="M100 104 L84 100 L84 114 L100 116 Z" fill={color} stroke="#64748B" />
      <path d="M380 104 L396 100 L396 114 L380 116 Z" fill={color} stroke="#64748B" />
      <path d={BODY} fill={color} stroke="#64748B" strokeWidth="1" />
      <path d="M170 66 L310 66 L338 102 L142 102 Z" fill="#1E293B" opacity="0.9" />
      <path d="M112 118 L170 122 L170 134 L112 132 Z" fill="#F8FAFC" stroke="#94A3B8" />
      <path d="M368 118 L310 122 L310 134 L368 132 Z" fill="#F8FAFC" stroke="#94A3B8" />
      <rect x="186" y="122" width="108" height="30" rx="8" fill="#1E293B" />
      <circle cx="240" cy="137" r="6" fill="#94A3B8" />
      <rect x="170" y="166" width="140" height="14" rx="6" fill="#1E293B" />
    </>
  );
}

function Rear({ color }) {
  return (
    <>
      <ellipse cx="240" cy="218" rx="170" ry="8" fill="#0B192C" opacity="0.14" />
      <rect x="108" y="190" width="44" height="28" rx="6" fill="#0F172A" />
      <rect x="328" y="190" width="44" height="28" rx="6" fill="#0F172A" />
      <path d={BODY} fill={color} stroke="#64748B" strokeWidth="1" />
      <path d="M176 66 L304 66 L330 100 L150 100 Z" fill="#1E293B" opacity="0.9" />
      <rect x="160" y="56" width="160" height="8" rx="4" fill="#1E293B" opacity="0.7" />
      <path d="M110 116 L176 120 L176 132 L110 130 Z" fill="#B91C1C" />
      <path d="M370 116 L304 120 L304 132 L370 130 Z" fill="#B91C1C" />
      <rect x="176" y="123" width="128" height="5" fill="#B91C1C" opacity="0.75" />
      <rect x="208" y="146" width="64" height="18" rx="3" fill="#F8FAFC" stroke="#94A3B8" />
      <rect x="160" y="174" width="160" height="10" rx="4" fill="#1E293B" />
    </>
  );
}

function Top({ color }) {
  return (
    <>
      <rect x="300" y="40" width="16" height="12" rx="3" fill="#1E293B" />
      <rect x="300" y="188" width="16" height="12" rx="3" fill="#1E293B" />
      <rect x="60" y="50" width="360" height="140" rx="60" fill={color} stroke="#64748B" />
      <path d="M300 66 L344 80 L344 160 L300 174 Z" fill="#1E293B" opacity="0.9" />
      <path d="M128 72 L102 84 L102 156 L128 168 Z" fill="#1E293B" opacity="0.9" />
      <rect x="138" y="70" width="156" height="100" rx="18" fill={color} stroke="#0B192C" strokeOpacity="0.2" />
      <rect x="196" y="92" width="72" height="56" rx="8" fill="#1E293B" opacity="0.85" />
      <line x1="150" y1="78" x2="282" y2="78" stroke="#0B192C" strokeOpacity="0.35" strokeWidth="3" />
      <line x1="150" y1="162" x2="282" y2="162" stroke="#0B192C" strokeOpacity="0.35" strokeWidth="3" />
    </>
  );
}

/* Dashboard view, used by the logged-in car detail page ("Interior" photo). */
function Interior({ color }) {
  return (
    <>
      <rect x="0" y="0" width="480" height="240" fill="#CBD5E1" />
      <path d="M0 40 Q240 10 480 40 L480 100 Q240 70 0 100 Z" fill="#E2E8F0" />
      <path d="M0 124 Q240 74 480 124 L480 240 L0 240 Z" fill="#1E293B" />
      <path d="M20 138 Q240 96 460 138" stroke={color} strokeWidth="4" fill="none" />
      <rect x="206" y="96" width="132" height="62" rx="8" fill="#0B192C" stroke="#475569" />
      <rect x="216" y="106" width="52" height="8" rx="3" fill="#334155" />
      <rect x="216" y="120" width="80" height="8" rx="3" fill="#334155" />
      <rect x="216" y="134" width="64" height="8" rx="3" fill="#FF5500" opacity="0.8" />
      <circle cx="122" cy="176" r="52" fill="none" stroke="#0F172A" strokeWidth="14" />
      <circle cx="122" cy="176" r="16" fill="#334155" />
      <rect x="352" y="168" width="80" height="10" rx="5" fill="#334155" />
      <rect x="250" y="180" width="40" height="44" rx="8" fill="#334155" />
    </>
  );
}

const SHAPES = { suv: Suv, sedan: Sedan, hatch: Hatch };

export function CarArt({ shape = "suv", view = "left", color = "#FF5500", bg = "transparent", className = "", decorative = false }) {
  const isSide = view in SIDE_TRANSFORMS;
  const Shape = SHAPES[shape] ?? Suv;
  const Straight = { front: Front, rear: Rear, top: Top, interior: Interior }[view];

  return (
    <div
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `Illustration of the car, ${VIEW_NAMES[view] ?? view} view`}
      className={`relative aspect-[2/1] w-full overflow-hidden ${className}`}
      style={{ background: bg }}
    >
      {isSide ? (
        <div className="absolute inset-0" style={{ transform: SIDE_TRANSFORMS[view], transformOrigin: "50% 60%" }}>
          <svg viewBox="0 0 480 240" width="100%" height="100%" aria-hidden="true">
            <Shape color={color} />
          </svg>
        </div>
      ) : (
        Straight && (
          <svg viewBox="0 0 480 240" width="100%" height="100%" aria-hidden="true" className="absolute inset-0">
            <Straight color={color} />
          </svg>
        )
      )}
    </div>
  );
}
