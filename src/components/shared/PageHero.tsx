import { ReactNode } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export function PageHero({ title, subtitle, children }: PageHeroProps) {
  return (
    <section className="border-b border-black/5 bg-[var(--surface-muted)] pb-12 pt-[calc(var(--header-height)+2rem)] md:pt-[calc(var(--header-height-md)+3rem)] md:pb-16">
      <div className="container-main">
        <ScrollReveal variant="fade">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-blue">
            MV Infrastructure Solutions
          </p>
          <h1 className="font-display text-3xl font-semibold text-navy md:text-4xl">
            {title}
          </h1>
          <div className="mt-4 h-px w-20 bg-gold" />
          {subtitle && (
            <p className="mt-4 max-w-2xl leading-relaxed text-graphite">
              {subtitle}
            </p>
          )}
          {children}
        </ScrollReveal>
      </div>
    </section>
  );
}
