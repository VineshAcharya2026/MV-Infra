import { stats, company } from "@/data/company";
import { Counter } from "@/components/ui/Counter";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CurvedWaveDivider } from "@/components/shared/CurvedDivider";

export function StatsSection() {
  return (
    <section className="relative">
      <CurvedWaveDivider fill="#ffffff" />
      <div className="gradient-brand section-padding !py-16 md:!py-20">
        <div className="container-main">
          <ScrollReveal className="mb-12 text-center">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/60">
              Our Track Record
            </p>
            <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
              {company.statsTitle}
            </h2>
            <div className="mx-auto mt-4 h-px w-20 bg-gold" />
          </ScrollReveal>

          <div className="grid grid-cols-2 divide-x divide-y divide-white/15 overflow-hidden rounded-xl border border-white/15 md:grid-cols-4 md:divide-y-0">
            {stats.map((stat, i) => (
              <ScrollReveal
                key={stat.label}
                delay={i * 0.1}
                variant="flipLeft"
                className="px-6 py-10"
              >
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
      <CurvedWaveDivider fill="#ffffff" className="rotate-180" />
    </section>
  );
}
