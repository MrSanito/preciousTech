import { IMPACT_STATS, PARTNERS } from "@/data/site-data";

export function PartnersAndStats() {
  const repeated = [...PARTNERS, ...PARTNERS];

  return (
    <>
      <section className="overflow-hidden border-b border-neutral-200 bg-neutral-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            Global certification partners &amp; hiring ecosystem
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 px-6">
            {repeated.map((partner, idx) => (
              <span
                key={`${partner}-${idx}`}
                className="shrink-0 text-sm font-extrabold tracking-[0.22em] text-neutral-400 transition-colors hover:text-[#1c1c1b] sm:text-base"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1c1c1b] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.value}
                className="border-l-2 border-[#e50914] pl-5"
              >
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
