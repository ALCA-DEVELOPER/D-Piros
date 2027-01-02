import { useCallback, useState } from "react";
import CulinaryMarquee from "@/components/CulinaryMarquee";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MenuSection from "@/components/MenuSection";
import MicaPreloader from "@/components/MicaPreloader";
import Navbar from "@/components/Navbar";
import OccasionsSection from "@/components/OccasionsSection";
import StorySection from "@/components/StorySection";
import { type MenuCategoryId } from "@/data/dpirosData";
import { useLenis } from "@/hooks/useLenis";

export default function App() {
  useLenis();
  const [activeMenuTab, setActiveMenuTab] = useState<MenuCategoryId>("kiddos");
  const [preloaderRunId, setPreloaderRunId] = useState(1);
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setPreloaderRunId((n) => n + 1);
    setShowPreloader(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#141210]">
      {showPreloader && (
        <MicaPreloader
          key={preloaderRunId}
          onComplete={handlePreloaderDone}
        />
      )}
      <Navbar onReplayIntro={handleReplayIntro} />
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
