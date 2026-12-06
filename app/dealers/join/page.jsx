import { Header } from "../../components/home/Header";
import { Footer } from "../../components/home/Footer";
import { DEALER_BENEFITS } from "@/app/data/site";
import { DealerApplication } from "./DealerApplication";

export const metadata = { title: "Become a dealer partner · CARNEX" };

const STEPS = ["Apply with your showroom details", "We verify your authorisation and GST", "Join next month’s price round"];

export default function DealerJoinPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <Header />
      <main className="flex-1">
        <section className="bg-navy px-4 pb-14 pt-10 text-white sm:px-8 sm:pt-14">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
            <span className="self-start rounded-full border border-brand/45 bg-brand/16 px-3.5 py-1.5 text-[13px] font-bold tracking-[0.5px] text-brand-soft">
              FOR AUTHORISED DEALERS
            </span>
            <h1 className="m-0 max-w-[760px] font-display text-[34px] font-bold leading-tight sm:text-[52px]">Sell to buyers who are ready to book</h1>
            <p className="m-0 max-w-[620px] text-lg leading-normal text-slate-300">
              One fair price round a month. No cold leads, no bidding wars in the showroom. Buyers see your offer, pick on facts, and book.
            </p>
            <ol className="m-0 mt-2 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-3">
              {STEPS.map((s, k) => (
                <li key={s} className="flex items-center gap-3 rounded-2xl bg-navy-raised px-4 py-3.5 text-[15px] font-semibold">
                  <span className="flex size-7 flex-none items-center justify-center rounded-full bg-brand text-[13px] font-bold text-navy">{k + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-8 sm:py-14">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_560px]">
            <div className="flex flex-col gap-4">
              <h2 className="m-0 font-display text-[28px] font-bold">Why dealers join CARNEX</h2>
              {DEALER_BENEFITS.map((b) => (
                <div key={b.title} className="rounded-[20px] bg-white p-5 sm:p-6">
                  <b className="text-lg">{b.title}</b>
                  <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-slate-600">{b.text}</p>
                </div>
              ))}
            </div>
            <DealerApplication />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
