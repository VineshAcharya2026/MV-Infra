import { clienteleNames } from "@/data/faq";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function ClienteleSection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <ScrollReveal className="mx-auto text-center">
          <SectionTitle
            align="center"
            title={
              <>
                Our Esteemed{" "}
                <span className="font-bold underline-gold">Clientele</span>
              </>
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {clienteleNames.map((name, i) => (
            <ScrollReveal key={name} delay={i * 0.05}>
              <div className="card-elegant flex h-20 items-center justify-center p-4 text-center transition-colors hover:border-gold/40">
                <span className="text-xs font-medium text-graphite/60">
                  {name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/clientele" variant="outline">
            View more
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ClienteleGrid() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {clienteleNames.map((name, i) => (
        <ScrollReveal key={name} delay={i * 0.05}>
          <div className="card-elegant flex h-24 items-center justify-center p-4 transition-colors hover:border-gold/40">
            <span className="text-center text-sm font-medium text-graphite/70">
              {name}
            </span>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
