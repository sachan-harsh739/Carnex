import { Suspense } from "react";
import { Header } from "../components/home/Header";
import { Footer } from "../components/home/Footer";
import { BrowseResults } from "./BrowseResults";

export const metadata = { title: "Browse cars · CARNEX" };

export default function BrowsePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <Header />
      <main className="flex-1 px-4 py-8 sm:px-8 sm:py-10">
        <Suspense fallback={<div className="mx-auto max-w-[1280px] text-slate-600">Loading cars…</div>}>
          <BrowseResults />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
