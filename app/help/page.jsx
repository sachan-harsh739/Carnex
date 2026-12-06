import { Suspense } from "react";
import Link from "next/link";
import { ROUTES } from "@/app/data/home";
import { SimpleHeader } from "../components/ui";
import { HelpCentre } from "./HelpCentre";

export const metadata = { title: "Help centre · CARNEX" };

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <SimpleHeader sub="Help">
        <a href="#contact" className="hidden font-semibold text-white no-underline transition-colors hover:text-brand-soft sm:inline">
          Contact support
        </a>
        <Link href={ROUTES.login} className="font-semibold text-white no-underline transition-colors hover:text-brand-soft">
          Log in
        </Link>
        <Link
          href={ROUTES.login}
          className="inline-flex min-h-11 items-center rounded-xl bg-brand px-4 text-[15px] font-bold text-navy no-underline transition-colors hover:bg-[#ff6a1f] sm:px-6"
        >
          See dealer offers
        </Link>
      </SimpleHeader>
      <Suspense fallback={null}>
        <HelpCentre />
      </Suspense>
    </div>
  );
}
