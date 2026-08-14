import Image from "next/image";
import { team } from "@/data/team";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function LeadershipSection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <ScrollReveal className="mx-auto text-center">
          <SectionTitle
            align="center"
            title={
              <>
                Our <span className="font-bold underline-gold">Leadership</span>{" "}
                Team
              </>
            }
          />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {team.map((member, i) => (
            <ScrollReveal key={member.id} delay={i * 0.15}>
              <div className="card-elegant group overflow-hidden !p-0">
                <div className="relative h-[280px] md:h-[320px]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/95 via-navy/30 to-transparent p-6">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {member.name}
                    </h3>
                    <div className="mt-2 h-px w-16 bg-gold" />
                    <p className="mb-3 mt-3 text-sm font-medium tracking-wide text-gold">
                      {member.role}
                    </p>
                    <p className="text-sm font-light italic leading-relaxed text-white/85">
                      &ldquo;{member.quote}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
