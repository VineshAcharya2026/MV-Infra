import { faqItems } from "@/data/faq";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Accordion } from "@/components/ui/Accordion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function FaqSection() {
  return (
    <section className="section-padding section-muted">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <SectionTitle
              title={
                <>
                  Frequently Asked{" "}
                  <span className="font-bold underline-gold">Questions</span>
                </>
              }
            />
            <p className="leading-relaxed text-graphite/85">
              Find answers to common questions about our waterproofing,
              retrofitting, and flooring services. Contact us for project-specific
              inquiries.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <Accordion items={faqItems} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
