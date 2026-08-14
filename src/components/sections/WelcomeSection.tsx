import { company, expertiseItems } from "@/data/company";
import { homepageImages } from "@/data/homepage-images";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import Image from "next/image";

export function AboutSection() {
  return (
    <section className="section-home border-b border-navy/5 bg-white">
      <div className="container-main">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <SectionTitle
              subtitle={company.heroSubtitle}
              title={
                <>
                  Welcome to{" "}
                  <span className="font-bold underline-gold">{company.name}</span>
                </>
              }
            />
            <p className="mb-5 text-sm leading-relaxed text-graphite/90 md:text-base">
              {company.welcomeText}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {expertiseItems.slice(0, 8).map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-gold">✓</span>
                  <span className="text-sm text-graphite">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/about-us">About Us</Button>
              <Button href="/services" variant="outline">
                Our Services
              </Button>
            </div>
          </div>

          <div className="image-elegant">
            <Image
              src={homepageImages.welcome}
              alt="Construction team at infrastructure project site"
              width={612}
              height={400}
              className="h-auto max-h-[360px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
