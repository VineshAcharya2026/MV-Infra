import type { Metadata } from "next";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Services",
  description: `Waterproofing, insulation, and flooring services by ${company.name}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Waterproofing Services"
        subtitle="Transform your project with our comprehensive waterproofing, insulation, and flooring services."
      />

      <section className="section-padding">
        <div className="container-main">
          <ScrollReveal>
            <p className="mx-auto mb-16 max-w-3xl text-center leading-relaxed text-graphite/90">
              At {company.legalName}, we understand the critical importance of
              keeping your residential, commercial, and industrial spaces dry and
              protected. We undertake{" "}
              <strong className="font-semibold text-navy">
                WATERPROOFING | INSULATION | FLOORINGS
              </strong>{" "}
              for projects of all scales.
            </p>
          </ScrollReveal>

          <div className="space-y-20">
            {services.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 0.05}>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="image-elegant relative h-64 md:h-80">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="font-display text-2xl font-semibold text-navy">
                      {service.title}
                    </h2>
                    <div className="mt-4 h-px w-16 bg-gold" />
                    <p className="mt-5 leading-relaxed text-graphite/90">
                      {service.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button href="/contact-us">Contact Us for a Quote</Button>
          </div>
        </div>
      </section>
    </>
  );
}
