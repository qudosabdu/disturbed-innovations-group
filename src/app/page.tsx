import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import MarqueeBanner from "@/components/sections/marquee-banner";
import TopProjects from "@/components/sections/top-projects";
import KeyBenefits from "@/components/sections/key-benefits";
import BrandGrid from "@/components/sections/brand-grid";
import Philosophy from "@/components/sections/philosophy";
import LocationActivations from "@/components/sections/location-activations";
import FeaturedProjectsSlider from "@/components/sections/featured-projects-slider";
import Footer from "@/components/sections/footer";
import BrandServicesSection from "@/components/sections/brand-services-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <MarqueeBanner />
      <TopProjects />
      <KeyBenefits />
      <BrandGrid />
      <Philosophy />
       <BrandServicesSection />
      <LocationActivations />
      <FeaturedProjectsSlider />
      <Footer />
    </main>
  );
}
