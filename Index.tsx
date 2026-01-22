import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { SupportSection } from "@/components/sections/SupportSection";
import { VIPSection } from "@/components/sections/VIPSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { Footer } from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <SolutionsSection />
        <SupportSection />
        <VIPSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
