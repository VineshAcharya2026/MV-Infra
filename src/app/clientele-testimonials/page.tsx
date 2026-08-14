import type { Metadata } from "next";
import { company } from "@/data/company";
import { testimonials } from "@/data/team";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "Clientele Testimonials",
  description: `What our clients say about ${company.name}.`,
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Clientele Testimonials"
        subtitle="Hear from our valued clients about their experience working with us."
      />
      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 0.1}>
                <blockquote className="card-elegant flex h-full flex-col p-6">
                  <p className="flex-1 text-sm italic leading-relaxed text-graphite/85">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-black/5 pt-4">
                    <cite className="not-italic">
                      <span className="font-medium text-navy">{t.name}</span>
                      <br />
                      <span className="text-xs text-silver">{t.company}</span>
                    </cite>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
