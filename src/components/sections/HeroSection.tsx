import Image from "next/image";
import { company } from "@/data/company";
import { homepageImages } from "@/data/homepage-images";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative pt-[var(--header-height)] md:pt-[var(--header-height-md)]">
      <div className="relative h-[280px] sm:h-[340px] md:h-[420px]">
        <Image
          src={homepageImages.hero}
          alt="MV Infrastructure Solutions — construction and waterproofing projects"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-main px-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-gold md:text-sm">
              {company.heroSubtitle}
            </p>
            <h1 className="max-w-3xl font-display text-2xl font-semibold text-white sm:text-4xl md:text-5xl">
              {company.name}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-white/85 md:text-base">
              {company.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/services" variant="gold">
                Explore Services
              </Button>
              <Button href="/contact-us" variant="white">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
