import { stats, company } from "@/data/company";
import { Counter } from "@/components/ui/Counter";
import { Button } from "@/components/ui/Button";

export function StatsSection() {
  return (
    <section className="gradient-brand py-10 md:py-12">
      <div className="container-main">
        <div className="mb-6 text-center">
          <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/60">
            Our Track Record
          </p>
          <h2 className="font-display text-xl font-semibold text-white md:text-2xl">
            {company.statsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 divide-x divide-y divide-white/15 overflow-hidden rounded-lg border border-white/15 md:grid-cols-4 md:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-3 py-5 md:px-5 md:py-6">
              <Counter
                end={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 text-center">
          <h3 className="font-display text-lg font-semibold text-white md:text-xl">
            {company.ctaTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-white/75">
            {company.ctaText}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button href="/about-us" variant="gold">
              About Us
            </Button>
            <Button href="/portfolio" variant="white">
              Our Portfolio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
