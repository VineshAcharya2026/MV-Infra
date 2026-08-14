import Image from "next/image";
import { services } from "@/data/services";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function ServicesSection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <ScrollReveal className="mx-auto text-center">
          <SectionTitle
            align="center"
            title={
              <>
                Our <span className="font-bold underline-gold">Specialized</span>{" "}
                Services
              </>
            }
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 0.08}>
              <div className="card-elegant group overflow-hidden transition-transform duration-300 hover:-translate-y-0.5">
                <div className="relative m-2.5 overflow-hidden rounded-lg">
                  <div className="relative h-36">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="px-4 pb-5 pt-1">
                  <h3 className="mb-1.5 font-display text-base font-semibold text-navy">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-graphite/85">
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
