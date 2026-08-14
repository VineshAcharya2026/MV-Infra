import { company, expertiseItems } from "@/data/company";
import { homepageImages } from "@/data/homepage-images";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import Image from "next/image";

export function AboutSection() {
  return (
    <section className="section-padding">
      <div className="container-main space-y-10 md:space-y-12">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <SectionTitle
            align="center"
            subtitle={company.heroSubtitle}
            title={
              <>
                Welcome to{" "}
                <span className="font-bold underline-gold">{company.name}</span>
              </>
            }
          />
          <p className="text-base leading-relaxed text-graphite/90">
            {company.welcomeText}
          </p>
        </ScrollReveal>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <ScrollReveal className="lg:col-span-5" variant="flipLeft">
            <div className="image-elegant">
              <Image
                src={homepageImages.welcome}
                alt="Construction team at infrastructure project site"
                width={612}
                height={420}
                className="h-auto w-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-navy md:text-2xl">
              Our <span className="underline-gold">Expertise</span> Encompasses
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-graphite/85 md:text-base">
              {company.expertiseText}
            </p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {expertiseItems.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[10px] text-gold">
                    ✓
                  </span>
                  <span className="text-sm text-graphite">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/about-us">About Us</Button>
              <Button href="/services" variant="outline">
                Our Services
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
