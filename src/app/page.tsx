import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/WelcomeSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ClienteleSection } from "@/components/sections/ClienteleSection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <LeadershipSection />
      <StatsSection />
      <ClienteleSection />
      <FaqSection />
    </>
  );
}
