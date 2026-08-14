import Image from "next/image";
import { company } from "@/data/company";
import { homepageImages } from "@/data/homepage-images";
import { CurvedDivider } from "@/components/shared/CurvedDivider";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative pt-[var(--header-height)] md:pt-[var(--header-height-md)]">
      <div className="relative h-[420px] md:h-[620px]">
        <Image
          src={homepageImages.hero}
          alt="MV Infrastructure Solutions — construction and waterproofing projects"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-navy/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <ScrollReveal variant="fade" className="px-4 text-center">
            <div className="mx-auto mb-4 h-px w-16 bg-gold" />
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-gold md:text-sm">
              {company.heroSubtitle}
            </p>
            <h1 className="font-display text-3xl font-semibold text-white md:text-5xl lg:text-6xl">
              {company.name}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm font-light text-white/85 md:text-base">
              {company.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/services" variant="gold">
                Explore Services
              </Button>
              <Button href="/contact-us" variant="white">
                Contact Us
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <CurvedDivider fill="#ffffff" />
    </section>
  );
}
