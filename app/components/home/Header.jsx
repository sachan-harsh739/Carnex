"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, MapPin, Search, UserRound } from "lucide-react";
import { BRAND, LOCATIONS, NAV_LINKS, ROUTES } from "@/app/data/home";
import { useLocation, useToast } from "../AppProviders";
import { SmartLink } from "../SmartLink";
import { Wordmark } from "../Logo";

function SearchBar() {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const router = useRouter();

  function onSubmit(e) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `${ROUTES.browse}?q=${encodeURIComponent(q)}` : ROUTES.browse);
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className="order-3 flex h-12 w-full max-w-[640px] flex-[1_1_360px] items-center gap-2.5 rounded-xl border border-white bg-white px-4 transition-shadow focus-within:shadow-[0_0_0_3px_rgba(255,85,0,0.45)] md:order-none md:w-auto"
    >
      <button type="submit" aria-label="Search" className="-ml-1 rounded-md p-1 text-slate-600 transition-colors hover:text-brand-dark">
        <Search className="size-5" strokeWidth={2} aria-hidden="true" />
      </button>
      <label htmlFor="site-search" className="sr-only">
        Search cars
      </label>
      <input
        id="site-search"
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a car, brand or ask a question"
        className="min-w-0 flex-1 border-0 bg-transparent text-[15px] text-navy outline-none placeholder:text-slate-500"
      />
    </form>
  );
}

function LocationPicker() {
  const { location, setLocation } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const toast = useToast();

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative ml-auto flex-none">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 cursor-pointer items-center gap-2 bg-transparent text-sm font-semibold text-navy transition-colors hover:text-brand-dark"
      >
        <MapPin className="size-[18px] text-brand-dark" strokeWidth={2.2} aria-hidden="true" />
        {location.city} · {location.pin}
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={3} aria-hidden="true" />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Choose your city"
          className="animate-fade-up absolute right-0 top-full z-30 mt-1 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-[0_18px_40px_rgba(11,25,44,0.18)]"
        >
          {LOCATIONS.map((loc) => {
            const selected = loc.city === location.city;
            return (
              <li key={loc.city} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setLocation(loc);
                    setOpen(false);
                    toast(`Showing cars and dealer offers for ${loc.city} · ${loc.pin}.`);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-100 ${selected ? "font-semibold text-navy" : "text-slate-600"}`}
                >
                  <span>
                    {loc.city} <span className="text-slate-500">· {loc.pin}</span>
                  </span>
                  {selected && <Check className="size-4 text-brand-dark" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
          <li className="border-t border-slate-200 px-4 py-2 text-xs text-slate-500">More cities coming soon</li>
        </ul>
      )}
    </div>
  );
}

function isActive(link, pathname) {
  return link.match.some((m) => (m === "/" ? pathname === "/" : pathname === m || pathname.startsWith(`${m}/`)));
}

export function Header() {
  const pathname = usePathname();
  return (
    <header className="bg-navy">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3.5 sm:px-8">
        <Link href="/" className="flex flex-col leading-none no-underline" aria-label={`${BRAND.name} home`}>
          <Wordmark className="text-2xl tracking-[1px] sm:text-[28px]" />
          <span className="mt-1 text-[10px] font-bold tracking-[1.5px] text-slate-400">DEKHO SAB, CHUNO BEST</span>
        </Link>

        <SearchBar />

        <div className="ml-auto flex items-center gap-3.5">
          <SmartLink
            href={ROUTES.login}
            label="Log in"
            className="flex items-center gap-2 px-1 py-2.5 text-[15px] font-semibold text-white no-underline transition-colors hover:text-brand-soft"
          >
            <UserRound className="size-[22px]" strokeWidth={2} aria-hidden="true" />
            Log in
          </SmartLink>
        </div>
      </div>

      <nav aria-label="Main" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-[52px] max-w-[1280px] items-center gap-x-8 overflow-x-auto px-4 [scrollbar-width:none] sm:px-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(link, pathname);
            return (
            <SmartLink
              key={link.label}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap border-b-3 py-[15px] text-sm tracking-[0.5px] no-underline transition-colors ${
                active
                  ? "border-brand font-bold text-navy"
                  : "border-transparent font-semibold text-slate-600 hover:border-slate-300 hover:text-navy"
              }`}
            >
              {link.label}
            </SmartLink>
            );
          })}
          <LocationPicker />
        </div>
      </nav>
    </header>
  );
}
