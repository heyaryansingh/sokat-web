import HeroSection from "@/components/sections/HeroSection";
import TrustedBySection from "@/components/sections/TrustedBySection";
import StatsSection from "@/components/sections/StatsSection";
import WhySokatSection from "@/components/sections/WhySokatSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ImpactTimelineSection from "@/components/sections/ImpactTimelineSection";
import TeamSection from "@/components/sections/TeamSection";
import NewsSection from "@/components/sections/NewsSection";
import AwardsSection from "@/components/sections/AwardsSection";
import FooterSection from "@/components/sections/FooterSection";
import GlowDivider from "@/components/ui/GlowDivider";

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-[#07080D] overflow-x-clip">
      <HeroSection />
      <TrustedBySection />
      <GlowDivider />
      <StatsSection />
      <GlowDivider />
      <WhySokatSection />
      <CapabilitiesSection />
      <GlowDivider />
      <ImpactTimelineSection />
      <GlowDivider />
      <AwardsSection />
      <GlowDivider />
      <TeamSection />
      <GlowDivider />
      <NewsSection />
      <FooterSection />
    </main>
  );
}
