import { faqItems } from "@/data/faq";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Accordion } from "@/components/ui/Accordion";

export function FaqSection() {
  return (
    <section className="section-home border-t border-navy/5 bg-white">
      <div className="container-main">
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <SectionTitle
              title={
                <>
                  Frequently Asked{" "}
                  <span className="font-bold underline-gold">Questions</span>
                </>
              }
            />
            <p className="text-sm leading-relaxed text-graphite/85">
              Find answers to common questions about our waterproofing,
              retrofitting, and flooring services.
            </p>
          </div>
          <div className="lg:col-span-3">
            <Accordion items={faqItems.slice(0, 4)} />
          </div>
        </div>
      </div>
    </section>
  );
}
