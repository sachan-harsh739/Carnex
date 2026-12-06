"use client";

/*
 * CarGallery — the photo / 360° viewer on the logged-in car detail page.
 *
 * Two modes (tabs):
 *   "photos" – pick one of 8 fixed angles from the thumbnails
 *   "spin"   – rotate the car in 60° steps: drag the picture sideways, use
 *              the ‹ › buttons, or the slider
 * Plus a row of colour swatches that repaint the car.
 *
 * State: mode, photo (index of the chosen angle), spin (0–5), color (index).
 * dragX (a ref, not state) remembers where a drag started — it changes on
 * every mouse move, so storing it in state would re-render too often.
 */

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal, RotateCw } from "lucide-react";
import { CarArt } from "@/app/components/CarArt";
import { DETAIL_COLORS, PHOTO_VIEWS } from "@/app/data/after-login/cars";

const SPIN_STEPS = 6; // the spin uses the first 6 angles, 60° apart

export function CarGallery({ shape }) {
  const [mode, setMode] = useState("photos");
  const [photo, setPhoto] = useState(1); // starts on "Front ¾" like the design
  const [spin, setSpin] = useState(1);
  const [color, setColor] = useState(4); // "Starry Night"
  const dragX = useRef(null);

  const spinOn = mode === "spin";
  const view = PHOTO_VIEWS[spinOn ? spin : photo];
  const paint = DETAIL_COLORS[color];
  const step = (d) => setSpin((s) => (s + d + SPIN_STEPS) % SPIN_STEPS);

  // --- Drag-to-rotate (pointer events work for mouse, touch and pen) ---
  const onDown = (e) => {
    if (spinOn) dragX.current = e.clientX;
  };
  const onMove = (e) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    if (Math.abs(dx) > 50) {
      step(dx > 0 ? -1 : 1);
      dragX.current = e.clientX;
    }
  };
  const onUp = () => {
    dragX.current = null;
  };

  const tabClass = (on) =>
    `flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border-0 px-[18px] text-sm font-semibold transition-colors ${on ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-white"}`;

  return (
    <section aria-label="Car photos and 360 degree view" className="flex min-w-0 flex-[999_1_640px] flex-col gap-3.5">
      <div role="tablist" aria-label="View mode" className="flex flex-wrap gap-1.5 self-start rounded-xl bg-slate-100 p-1.5">
        <button type="button" role="tab" aria-selected={!spinOn} onClick={() => setMode("photos")} className={tabClass(!spinOn)}>
          Photos · 8 angles
        </button>
        <button type="button" role="tab" aria-selected={spinOn} onClick={() => setMode("spin")} className={tabClass(spinOn)}>
          <RotateCw className="size-4" strokeWidth={2.4} aria-hidden="true" />
          360° / 3D view
        </button>
      </div>

      {/* Big picture */}
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className={`relative touch-pan-y select-none rounded-[20px] bg-slate-100 px-4 pb-3 pt-12 sm:px-6 sm:pt-7 ${spinOn ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        <CarArt shape={shape} view={view.key} color={paint.hex} bg="#F1F5F9" />
        <span className="absolute left-4 top-4 rounded-lg bg-white px-2.5 py-1.5 text-[13px] font-bold">{view.label}</span>
        <span className="absolute right-4 top-4 rounded-lg bg-navy px-2.5 py-1.5 text-[13px] font-semibold text-white">{paint.name}</span>
        {spinOn && (
          <span className="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-navy/85 px-3.5 py-2 text-[13px] font-semibold text-white">
            <MoveHorizontal className="size-4 text-brand" strokeWidth={2.4} aria-hidden="true" />
            Drag to rotate
          </span>
        )}
      </div>

      {spinOn ? (
        <div className="flex items-center gap-3.5 rounded-[14px] bg-slate-100 px-4 py-3">
          <button type="button" onClick={() => step(-1)} aria-label="Rotate left" className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white">
            <ChevronLeft className="size-[18px]" strokeWidth={2.4} aria-hidden="true" />
          </button>
          <label className="flex flex-1 flex-col gap-1 text-[13px] font-semibold text-slate-600">
            Angle · {spin * 60}°
            <input type="range" min={0} max={SPIN_STEPS - 1} step={1} value={spin} onChange={(e) => setSpin(Number(e.target.value))} className="w-full accent-brand" />
          </label>
          <button type="button" onClick={() => step(1)} aria-label="Rotate right" className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white">
            <ChevronRight className="size-[18px]" strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid gap-2.5 [grid-template-columns:repeat(auto-fill,minmax(min(120px,40%),1fr))]">
          {PHOTO_VIEWS.map((v, i) => (
            <button
              key={v.key}
              type="button"
              onClick={() => setPhoto(i)}
              aria-pressed={i === photo}
              aria-label={`${v.label} photo`}
              className={`flex cursor-pointer flex-col gap-1 rounded-xl border-2 bg-slate-100 px-1 pb-2 pt-1.5 text-xs font-semibold text-navy transition-colors ${
                i === photo ? "border-brand" : "border-slate-100 hover:border-slate-300"
              }`}
            >
              <CarArt shape={shape} view={v.key} color={paint.hex} bg="#F1F5F9" decorative />
              {v.label}
            </button>
          ))}
        </div>
      )}

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-2.5 text-sm font-semibold">
          Colour · <span className="font-medium text-slate-600">{paint.name}</span>
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {DETAIL_COLORS.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(i)}
              aria-pressed={i === color}
              aria-label={c.name}
              className={`size-11 cursor-pointer rounded-full border-[3px] bg-white p-[3px] ${i === color ? "border-brand" : "border-white"}`}
            >
              <span className="block size-full rounded-full border border-slate-300" style={{ background: c.hex }} />
            </button>
          ))}
        </div>
      </fieldset>
      <p className="m-0 text-xs text-slate-600">
        Illustrations shown. In the live product each car uses the manufacturer’s studio photo set: 8 fixed angles plus a 36-frame spin, or a 3D model where the brand provides one.
      </p>
    </section>
  );
}
