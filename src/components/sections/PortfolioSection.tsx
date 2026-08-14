"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { projects } from "@/data/projects";
import { company } from "@/data/company";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CurvedWaveDivider } from "@/components/shared/CurvedDivider";

export function PortfolioSection() {
  const completed = projects.filter((p) => p.category === "completed").slice(0, 6);

  return (
    <section className="relative bg-navy">
      <CurvedWaveDivider fill="#ffffff" />
      <div className="section-padding !py-16 md:!py-20">
        <div className="container-main">
          <ScrollReveal className="mx-auto text-center">
            <SectionTitle
              align="center"
              light
              title={
                <>
                  Take a Look at Our{" "}
                  <span className="font-bold text-gold">Portfolio</span>
                </>
              }
            />
            <p className="mx-auto mb-10 max-w-2xl text-center leading-relaxed text-white/75">
              {company.portfolioIntro}
            </p>
          </ScrollReveal>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            className="pb-12"
          >
            {completed.map((project) => (
              <SwiperSlide key={project.id}>
                <div className="card-elegant group overflow-hidden !border-white/10 !bg-white/5 !shadow-none backdrop-blur-sm">
                  <div className="relative h-64 overflow-hidden rounded-t-xl">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/0 opacity-0 transition-all duration-300 group-hover:bg-navy/75 group-hover:opacity-100">
                      <span className="mb-2 text-xs uppercase tracking-[0.15em] text-gold">
                        Completed Projects
                      </span>
                      <h3 className="px-4 text-center font-display text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                      <span className="mt-3 text-sm text-white/70 underline underline-offset-2">
                        View Large
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-white/10 bg-white/5 p-4 group-hover:hidden">
                    <p className="text-xs uppercase tracking-wider text-gold/80">
                      Completed Projects
                    </p>
                    <h3 className="font-display font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="text-center">
            <Button href="/portfolio" variant="gold">
              View More Projects →
            </Button>
          </div>
        </div>
      </div>
      <CurvedWaveDivider fill="#ffffff" className="rotate-180" />
    </section>
  );
}

export function PortfolioGrid({
  filter,
}: {
  filter?: "completed" | "ongoing" | "all";
}) {
  const filtered =
    filter && filter !== "all"
      ? projects.filter((p) => p.category === filter)
      : projects;

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((project, i) => (
        <ScrollReveal key={project.id} delay={i * 0.08}>
          <div className="card-elegant group overflow-hidden">
            <div className="relative h-56 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/85 to-transparent p-5 opacity-0 transition group-hover:opacity-100">
                <div>
                  <span className="text-xs uppercase tracking-wider text-gold">
                    {project.category === "completed" ? "Completed" : "Ongoing"}
                  </span>
                  <h3 className="font-display font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
            <div className="p-5">
              <span className="text-xs uppercase tracking-wider text-blue">
                {project.category} Projects
              </span>
              <h3 className="mt-1 font-display font-semibold text-navy">
                {project.title}
              </h3>
              {project.location && (
                <p className="mt-1 text-sm text-silver">{project.location}</p>
              )}
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
