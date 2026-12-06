import { Suspense } from "react";
import Link from "next/link";
import { ROUTES } from "@/app/data/home";
import { SimpleHeader } from "../components/ui";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Log in · CARNEX" };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <SimpleHeader>
        <span className="hidden sm:inline">New to CARNEX?</span>
        <Link href={ROUTES.register} className="font-semibold text-white underline underline-offset-2 hover:text-brand-soft">
          Create account
        </Link>
      </SimpleHeader>
      <main className="flex flex-1 items-start justify-center px-4 py-10 sm:items-center sm:py-16">
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </main>
    </div>
  );
}
