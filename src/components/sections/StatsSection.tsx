import { stats, company } from "@/data/company";
import { Counter } from "@/components/ui/Counter";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CurvedWaveDivider } from "@/components/shared/CurvedDivider";

export function StatsSection() {
  return (
    <section className="relative">
      <CurvedWaveDivider fill="#ffffff" />
      <div className="gradient-brand section-padding !py-12 md:!py-14">
        <div className="container-main">
          <ScrollReveal className="mb-8 text-center">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/60">
              Our Track Record
            </p>
            <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
              {company.statsTitle}
            </h2>
            <div className="mx-auto mt-3 h-px w-20 bg-gold" />
          </ScrollReveal>

          <div className="grid grid-cols-2 divide-x divide-y divide-white/15 overflow-hidden rounded-xl border border-white/15 md:grid-cols-4 md:divide-y-0">
            {stats.map((stat, i) => (
              <ScrollReveal
                key={stat.label}
                delay={i * 0.1}
                variant="flipLeft"
                className="px-4 py-7 md:px-6 md:py-8"
              >
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-10 border-t border-white/15 pt-8 text-center md:mt-12 md:pt-10">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/60">
              Nationwide Reach
            </p>
            <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
              {company.ctaTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
              {company.ctaText}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/about-us" variant="gold">
                About Us
              </Button>
              <Button href="/portfolio" variant="white">
                Our Portfolio
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <CurvedWaveDivider fill="#ffffff" className="rotate-180" />
    </section>
  );
}
