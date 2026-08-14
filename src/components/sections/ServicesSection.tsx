import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ServicesSection() {
  return (
    <section className="section-home section-muted">
      <div className="container-main">
        <SectionTitle
          align="center"
          className="mx-auto"
          title={
            <>
              Our <span className="font-bold underline-gold">Specialized</span>{" "}
              Services
            </>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="card-elegant group overflow-hidden"
            >
              <div className="relative h-32 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-graphite/85">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center">
          <Link
            href="/services"
            className="text-sm font-medium text-blue underline-offset-4 hover:underline"
          >
            View all services →
          </Link>
        </p>
      </div>
    </section>
  );
}
