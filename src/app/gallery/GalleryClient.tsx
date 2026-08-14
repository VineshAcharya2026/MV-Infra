"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/data/faq";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function GalleryClient() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A visual showcase of our projects and on-site work."
      />
      <section className="section-padding">
        <div className="container-main">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {galleryImages.map((src, i) => (
              <ScrollReveal key={src} delay={i * 0.05}>
                <button
                  type="button"
                  className="card-elegant mb-4 block w-full overflow-hidden p-0 text-left"
                  onClick={() => setLightbox(src)}
                >
                  <Image
                    src={src}
                    alt={`Gallery image ${i + 1}`}
                    width={600}
                    height={400}
                    className="w-full object-cover transition hover:scale-105"
                  />
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal
        >
          <button
            type="button"
            className="absolute right-4 top-4 text-3xl text-white"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            ×
          </button>
          <Image
            src={lightbox}
            alt="Gallery enlarged"
            width={1200}
            height={800}
            className="max-h-[90vh] w-auto object-contain"
          />
        </div>
      )}
    </>
  );
}
