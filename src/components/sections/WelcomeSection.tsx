import { company } from "@/data/company";
import { expertiseItems } from "@/data/company";
import { homepageImages } from "@/data/homepage-images";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";

export function WelcomeSection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal delay={0}>
            <SectionTitle
              subtitle={company.heroSubtitle}
              title={
                <>
                  Welcome to{" "}
                  <span className="font-bold underline-gold">{company.name}</span>{" "}
                  Private Limited
                </>
              }
            />
            <p className="mb-8 text-base leading-relaxed text-graphite/90">
              {company.welcomeText}
            </p>
            <Button href="/about-us">Read More</Button>
          </ScrollReveal>
          <ScrollReveal delay={1} variant="flipRight">
            <div className="image-elegant">
              <ParallaxImage
                src={homepageImages.welcome}
                alt="Construction team at infrastructure project site"
                width={612}
                height={556}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function ExpertiseSection() {
  return (
    <section className="section-padding section-muted">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal delay={0} variant="flipLeft" className="order-2 lg:order-1">
            <div className="image-elegant">
              <ParallaxImage
                src={homepageImages.expertise}
                alt="Modern commercial buildings and infrastructure"
                width={526}
                height={547}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={1} className="order-1 lg:order-2">
            <SectionTitle
              title={
                <>
                  Our <span className="font-bold underline-gold">Expertise</span>{" "}
                  Encompasses
                </>
              }
            />
            <p className="mb-8 leading-relaxed text-graphite/90">
              {company.expertiseText}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {expertiseItems.map((item, i) => (
                <ScrollReveal key={item} delay={i * 0.05}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs text-gold">
                      ✓
                    </span>
                    <span className="text-sm text-graphite">{item}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/services" variant="outline">
                Read more
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
