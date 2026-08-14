import type { Metadata } from "next";
import { company } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { ClienteleGrid } from "@/components/sections/ClienteleSection";

export const metadata: Metadata = {
  title: "Clientele",
  description: `Our valued customers and clientele — ${company.name}.`,
};

export default function ClientelePage() {
  return (
    <>
      <PageHero
        title="Clientele"
        subtitle="Some of our esteemed clientele who trust MV Infrastructure Solutions."
      />
      <section className="section-padding">
        <div className="container-main">
          <ClienteleGrid />
        </div>
      </section>
    </>
  );
}
