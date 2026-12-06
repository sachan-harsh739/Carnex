import { ROUTES } from "@/app/data/home";
import { SmartLink } from "./components/SmartLink";
import { HeaderLink, SimpleHeader, btnPrimary, btnSecondary } from "./components/ui";

export const metadata = { title: "Page not found · CARNEX" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-navy">
      <SimpleHeader>
        <HeaderLink href={ROUTES.help}>Help</HeaderLink>
      </SimpleHeader>
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <p aria-hidden="true" className="m-0 font-display text-[104px] font-bold leading-none tracking-[-2px] sm:text-[132px]">
          4<span className="text-brand">0</span>4
        </p>
        <h1 className="m-0 mt-6 font-display text-[28px] font-bold sm:text-[44px]">This road doesn’t go anywhere</h1>
        <p className="m-0 mt-5 max-w-[560px] text-[17px] leading-relaxed text-slate-600">
          The page may have moved, or the link has expired. Booking links stay private to your account, so log in to see them.
        </p>
        <div className="mt-7 flex w-full max-w-[360px] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <SmartLink href={ROUTES.home} className={`${btnPrimary} min-h-[54px] px-10`}>
            Go to homepage
          </SmartLink>
          <SmartLink href={`${ROUTES.login}?next=${encodeURIComponent(ROUTES.myRequests)}`} className={`${btnSecondary} min-h-[54px] px-10`}>
            My requests
          </SmartLink>
        </div>
      </main>
    </div>
  );
}
