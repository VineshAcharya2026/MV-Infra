import Image from "next/image";
import { team } from "@/data/team";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function LeadershipSection() {
  return (
    <section className="section-home bg-white">
      <div className="container-main">
        <SectionTitle
          align="center"
          className="mx-auto"
          title={
            <>
              Our <span className="font-bold underline-gold">Leadership</span>{" "}
              Team
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          {team.map((member) => (
            <article
              key={member.id}
              className="card-elegant flex flex-col overflow-hidden sm:flex-row"
            >
              <div className="relative h-48 w-full shrink-0 sm:h-auto sm:w-40 md:w-48">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-5">
                <h3 className="font-display text-lg font-semibold text-navy">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-gold">{member.role}</p>
                <p className="mt-2 text-sm italic leading-relaxed text-graphite/85">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
