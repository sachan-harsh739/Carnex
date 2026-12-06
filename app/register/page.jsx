import Link from "next/link";
import { ROUTES } from "@/app/data/home";
import { SimpleHeader } from "../components/ui";
import { RegisterForm } from "./RegisterForm";

export const metadata = { title: "Create account · CARNEX" };

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <SimpleHeader>
        <span>
          <span className="hidden sm:inline">Already have an account? </span>
          <Link href={ROUTES.login} className="font-semibold text-white underline underline-offset-2 hover:text-brand-soft">
            Log in
          </Link>
        </span>
      </SimpleHeader>
      <main className="flex-1 px-4 pb-12 pt-8 sm:pt-10">
        <RegisterForm />
      </main>
    </div>
  );
}
