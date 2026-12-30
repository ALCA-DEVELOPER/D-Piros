import { useState } from "react";
import CulinaryMarquee from "@/components/CulinaryMarquee";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MenuSection from "@/components/MenuSection";
import Navbar from "@/components/Navbar";
import OccasionsSection from "@/components/OccasionsSection";
import StorySection from "@/components/StorySection";
import { type MenuCategoryId } from "@/data/dpirosData";
import { useLenis } from "@/hooks/useLenis";

export default function App() {
  useLenis();
  const [activeMenuTab, setActiveMenuTab] = useState<MenuCategoryId>("kiddos");

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1E1712]">
      <Navbar />
      <main>
        <HeroSection />
        <CulinaryMarquee />
        <StorySection />
        <MenuSection
          activeTab={activeMenuTab}
          onChangeTab={setActiveMenuTab}
        />
        <OccasionsSection onSelectMenuTab={setActiveMenuTab} />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
