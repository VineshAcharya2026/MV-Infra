import type { Metadata } from "next";
import Image from "next/image";
import { aboutContent, company, timeline } from "@/data/company";
import { team } from "@/data/team";
import { PageHero } from "@/components/shared/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { LeadershipSection } from "@/components/sections/LeadershipSection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${company.name} — our vision, values, leadership, and journey of growth.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle={`Welcome to ${company.legalName}`}
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <SectionTitle title="Our Story" />
              <p className="mb-6 leading-relaxed text-graphite/90">
                {aboutContent.intro}
              </p>
              <h3 className="mb-2 font-display text-lg font-semibold text-navy">
                Our Vision
              </h3>
              <p className="mb-6 leading-relaxed text-graphite/85">
                {aboutContent.vision}
              </p>
              <h3 className="mb-2 font-display text-lg font-semibold text-navy">
                Our Values
              </h3>
              <p className="leading-relaxed text-graphite/85">
                {aboutContent.values}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={1} variant="flipRight">
              <div className="image-elegant relative h-80 md:h-96">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop"
                  alt="About MV Infrastructure"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="founder" className="section-padding section-muted scroll-mt-28">
        <div className="container-main">
          <ScrollReveal>
            <SectionTitle
              subtitle={aboutContent.founderTitle}
              title="Visionary Leader"
            />
            <p className="max-w-3xl leading-relaxed text-graphite/90">
              {aboutContent.founderText}
            </p>
            <blockquote className="card-elegant mt-8 border-l-4 border-l-gold p-6 italic text-graphite/85">
              &ldquo;{aboutContent.founderQuote}&rdquo;
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <ScrollReveal>
            <SectionTitle title="About Our Leadership Team" />
            <div className="card-elegant overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse text-left">
                <tbody>
                  {team.map((member) => (
                    <tr
                      key={member.id}
                      className="border-b border-black/5 last:border-0"
                    >
                      <td className="px-6 py-4 font-medium text-navy">
                        {member.role}
                      </td>
                      <td className="px-6 py-4 text-graphite">{member.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <LeadershipSection />

      <section id="journey" className="section-padding section-muted scroll-mt-28">
        <div className="container-main">
          <ScrollReveal className="mx-auto text-center">
            <SectionTitle
              align="center"
              title="Our Timeline — A Journey of Growth and Innovation"
            />
          </ScrollReveal>
          <div className="relative mx-auto max-w-2xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gold/40 md:left-1/2" />
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.1}>
                <div
                  className={`relative mb-12 flex ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } items-start gap-6`}
                >
                  <div className="absolute left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold bg-white md:left-1/2" />
                  <div
                    className={`ml-10 md:ml-0 md:w-1/2 ${
                      i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <span className="font-display text-xl font-semibold text-blue">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite/85">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
