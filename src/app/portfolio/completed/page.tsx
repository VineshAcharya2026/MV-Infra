import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { PortfolioGrid } from "@/components/sections/PortfolioSection";

export const metadata: Metadata = {
  title: "Completed Projects",
  description: `Completed waterproofing and infrastructure projects by ${company.name}.`,
};

const tabs = [
  { href: "/portfolio", label: "All Projects", active: false },
  { href: "/portfolio/completed", label: "Completed Projects", active: true },
  { href: "/portfolio/ongoing", label: "On Going Projects", active: false },
];

export default function CompletedProjectsPage() {
  return (
    <>
      <PageHero title="Completed Projects" />
      <section className="section-padding">
        <div className="container-main">
          <div className="mb-12 flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition ${
                  tab.active
                    ? "bg-navy text-white shadow-sm"
                    : "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
          <PortfolioGrid filter="completed" />
        </div>
      </section>
    </>
  );
}
