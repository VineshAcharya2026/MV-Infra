import type { Metadata } from "next";
import { company } from "@/data/company";
import { applicators } from "@/data/team";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "Authorized Applicators",
  description: `Authorized applicators partnered with ${company.name}.`,
};

export default function ApplicatorsPage() {
  return (
    <>
      <PageHero
        title="Authorized Applicators"
        subtitle="Our network of certified applicators delivering quality waterproofing solutions."
      />
      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {applicators.map((app, i) => (
              <ScrollReveal key={app.id} delay={i * 0.1}>
                <div className="card-elegant h-full p-6">
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {app.name}
                  </h3>
                  <div className="mt-2 h-px w-10 bg-gold" />
                  <p className="mt-3 text-sm font-medium text-blue">{app.city}</p>
                  <p className="mt-2 text-sm leading-relaxed text-graphite/85">
                    {app.certification}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
