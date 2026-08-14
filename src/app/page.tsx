import { HeroSection } from "@/components/sections/HeroSection";
import {
  WelcomeSection,
  ExpertiseSection,
} from "@/components/sections/WelcomeSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ClienteleSection } from "@/components/sections/ClienteleSection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <ExpertiseSection />
      <ServicesSection />
      <PortfolioSection />
      <LeadershipSection />
      <StatsSection />
      <CtaSection />
      <ClienteleSection />
      <FaqSection />
    </>
  );
}
