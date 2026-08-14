import type { Metadata } from "next";
import { company } from "@/data/company";
import { appreciationItems } from "@/data/faq";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "Appreciation",
  description: `Awards and recognition received by ${company.name}.`,
};

export default function AppreciationPage() {
  return (
    <>
      <PageHero
        title="Appreciation"
        subtitle="Recognition for our commitment to quality and excellence."
      />
      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {appreciationItems.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="card-elegant flex h-full flex-col items-center p-8 text-center">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-2xl">
                    🏆
                  </div>
                  <h3 className="font-display text-sm font-semibold text-navy">
                    {item.title}
                  </h3>
                  <div className="my-3 h-px w-8 bg-gold" />
                  <p className="text-xs text-silver">{item.organization}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
