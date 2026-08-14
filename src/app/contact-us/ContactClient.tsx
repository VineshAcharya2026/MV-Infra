"use client";

import { company } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function ContactClient() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with our team of experts for your waterproofing and infrastructure needs."
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-blue">
                Reach Out
              </p>
              <h2 className="font-display text-2xl font-semibold text-navy">
                Get Started Today
              </h2>
              <div className="mt-4 h-px w-16 bg-gold" />
              <p className="mt-5 mb-8 leading-relaxed text-graphite/90">
                Our team of experts will be glad to discuss your specific
                requirements and tailor a customized plan to protect your
                property.
              </p>

              <div className="card-elegant space-y-5 p-6">
                <div>
                  <h3 className="text-sm font-medium text-navy">Address</h3>
                  <p className="mt-1 text-sm text-graphite/85">
                    {company.contact.address}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-navy">Phone</h3>
                  <a
                    href={`tel:${company.contact.phone}`}
                    className="mt-1 block text-sm text-blue hover:text-gold"
                  >
                    {company.contact.phone}
                  </a>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-navy">Email</h3>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="mt-1 block text-sm text-blue hover:text-gold"
                  >
                    {company.contact.email}
                  </a>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-navy">Hours</h3>
                  <p className="mt-1 text-sm text-graphite/85">
                    {company.contact.hours}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={1}>
              {submitted ? (
                <div className="card-elegant border-l-4 border-l-gold p-8 text-center">
                  <h3 className="font-display text-xl font-semibold text-navy">
                    Thank you!
                  </h3>
                  <p className="mt-2 text-graphite/85">
                    We have received your message and will get back to you
                    shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card-elegant space-y-5 p-8">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm transition focus:border-blue focus:outline-none focus:ring-1 focus:ring-blue/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm transition focus:border-blue focus:outline-none focus:ring-1 focus:ring-blue/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      className="w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm transition focus:border-blue focus:outline-none focus:ring-1 focus:ring-blue/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm transition focus:border-blue focus:outline-none focus:ring-1 focus:ring-blue/30"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </ScrollReveal>
          </div>

          <div className="image-elegant mt-16 overflow-hidden">
            <iframe
              title="Office Location"
              src="https://maps.google.com/maps?q=Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full border-0 md:h-96"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
