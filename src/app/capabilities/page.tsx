import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import FooterSection from "@/components/sections/FooterSection";

export default function CapabilitiesPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080D] selection:bg-[#1B6FE8]/30 pt-24">
      <CapabilitiesSection />
      <FooterSection />
    </div>
  );
}
