import type { Metadata } from "next";
import { company, policyContent } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "Policy",
  description: `Privacy policy and terms for ${company.name}.`,
};

export default function PolicyPage() {
  return (
    <>
      <PageHero title="Policy" />
      <section className="section-padding">
        <div className="container-main max-w-3xl">
          <ScrollReveal>
            <div className="card-elegant space-y-8 p-8 md:p-10">
              <div>
                <h2 className="mb-3 font-display text-xl font-semibold text-navy">
                  Privacy Policy
                </h2>
                <div className="mb-4 h-px w-12 bg-gold" />
                <p className="leading-relaxed text-graphite/90">
                  {policyContent.privacy}
                </p>
              </div>
              <div>
                <h2 className="mb-3 font-display text-xl font-semibold text-navy">
                  Terms of Service
                </h2>
                <div className="mb-4 h-px w-12 bg-gold" />
                <p className="leading-relaxed text-graphite/90">
                  {policyContent.terms}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
