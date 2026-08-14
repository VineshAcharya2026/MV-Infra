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

export function PortfolioSection() {
  const completed = projects.filter((p) => p.category === "completed").slice(0, 6);

  return (
    <section className="bg-navy py-10 md:py-12">
      <div className="container-main">
        <SectionTitle
          align="center"
          light
          className="mx-auto"
          title={
            <>
              Take a Look at Our{" "}
              <span className="font-bold text-gold">Portfolio</span>
            </>
          }
        />
        <p className="mx-auto mb-6 max-w-2xl text-center text-sm leading-relaxed text-white/75 md:text-base">
          {company.portfolioIntro}
        </p>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="pb-10"
        >
          {completed.map((project) => (
            <SwiperSlide key={project.id}>
              <article className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[10px] uppercase tracking-wider text-gold/80">
                    Completed Projects
                  </p>
                  <h3 className="font-display text-sm font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center">
          <Button href="/portfolio" variant="gold">
            View More Projects →
          </Button>
        </div>
      </div>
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
      {filtered.map((project) => (
        <article key={project.id} className="card-elegant group overflow-hidden">
          <div className="relative h-56 overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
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
        </article>
      ))}
    </div>
  );
}
