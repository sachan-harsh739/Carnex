import { Suspense } from "react";
import { ROUTES } from "@/app/data/home";
import { HeaderLink, SimpleHeader } from "../components/ui";
import { VerifyCard } from "./VerifyCard";

export const metadata = { title: "Verify email · CARNEX" };

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <SimpleHeader>
        <HeaderLink href={ROUTES.help}>Help</HeaderLink>
      </SimpleHeader>
      <main className="flex flex-1 items-start justify-center px-4 py-10 sm:py-[120px]">
        <Suspense fallback={null}>
          <VerifyCard />
        </Suspense>
      </main>
    </div>
  );
}
