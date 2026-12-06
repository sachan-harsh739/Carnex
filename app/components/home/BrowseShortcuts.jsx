import { BODY_TYPES, BUDGET_TILES, ROUTES } from "@/app/data/home";
import { SmartLink } from "../SmartLink";
import { CarArt } from "../CarArt";

function Panel({ title, children }) {
  return (
    <div className="flex flex-col gap-4 rounded-[20px] bg-white p-5 sm:p-[26px]">
      <h2 className="m-0 font-display text-2xl font-bold">{title}</h2>
      {children}
    </div>
  );
}

export function BrowseShortcuts() {
  return (
    <section className="px-4 py-6 sm:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel title="Browse by budget">
          <div className="grid grid-cols-2 gap-2.5">
            {BUDGET_TILES.map((t) => (
              <SmartLink
                key={t.id}
                href={`${ROUTES.browse}?budget=${t.id}`}
                label={`Browse cars ${t.label}`}
                className={`flex flex-col gap-0.5 rounded-xl p-4 text-navy no-underline transition-colors ${
                  t.featured ? "border-2 border-brand bg-cream hover:bg-peach" : "border border-slate-200 hover:border-brand hover:bg-cream"
                }`}
              >
                <b className="text-[17px]">{t.label}</b>
                <span className="text-[13px] text-slate-600">{t.hint}</span>
              </SmartLink>
            ))}
          </div>
        </Panel>

        <Panel title="Browse by body type">
          <div className="grid grid-cols-3 gap-2.5">
            {BODY_TYPES.map((b) => (
              <SmartLink
                key={b.id}
                href={`${ROUTES.browse}?body=${b.id}`}
                label={`Browse ${b.label} cars`}
                className="group flex flex-col items-center gap-1 rounded-xl border border-slate-200 px-2 pb-3.5 pt-2.5 text-[15px] font-bold text-navy no-underline transition-colors hover:border-brand hover:bg-cream"
              >
                <span className="w-full max-w-[150px] transition-transform duration-300 group-hover:translate-x-1">
                  <CarArt shape={b.shape} view="left" color={b.color} decorative />
                </span>
                {b.label}
                <span className="text-xs font-medium text-slate-600">{b.models}</span>
              </SmartLink>
            ))}
          </div>
        </Panel>
      </div>
    </section>
  );
}
