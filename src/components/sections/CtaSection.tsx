import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function CtaSection() {
  return (
    <section className="section-padding section-muted">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal variant="flipLeft">
            <div className="grid grid-cols-2 gap-4">
              {statsPreview.map((stat) => (
                <div
                  key={stat.label}
                  className="card-elegant p-6 text-center"
                >
                  <div className="font-display text-3xl font-semibold text-navy">
                    {stat.value}
                  </div>
                  <div className="mx-auto mt-2 h-px w-8 bg-gold" />
                  <p className="mt-2 text-xs text-graphite/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-blue">
              Nationwide Reach
            </p>
            <h2 className="font-display text-2xl font-semibold text-navy md:text-3xl">
              {company.ctaTitle}
            </h2>
            <div className="mt-4 h-px w-20 bg-gold" />
            <p className="mt-5 leading-relaxed text-graphite/90">
              {company.ctaText}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about-us">About us</Button>
              <Button href="/portfolio" variant="outline">
                Our Portfolio
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

const statsPreview = [
  { value: "500+", label: "Customers served" },
  { value: "6", label: "Cities supported" },
  { value: "450+", label: "Completed Projects" },
  { value: "80+", label: "Ongoing Projects" },
];
