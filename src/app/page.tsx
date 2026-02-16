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
import Assets from "@/lib/assests";

const projects = [
  {
    title: "UEFA Women's Euros 2025",
    description: "Immersive holographic displays across 10+ stadiums reaching 500,000+ attendees.",
    image: Assets.uefaImage,
    tags: ["Sports", "Holographic", "Events"],
    href: "/projects/uefa-womens-euros",
    additionalImages: [Assets.HyperGram],
  },
  {
    title: "Amazon Retail Experience",
    description: "Interactive AR experiences transforming retail spaces globally.",
    image: Assets.amazonImage,
    tags: ["Retail", "AR", "Global"],
    href: "/projects/amazon-retail",
  },
  {
    title: "Pepsi Campaign",
    description: "Engaging brand activations at major events worldwide.",
    image: Assets.pepsiImage,
    tags: ["Beverage", "Events", "Experiential"],
    href: "/projects/pepsi-campaign",
    additionalImages: [Assets.HyperTouch],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <MarqueeBanner />
      <TopProjects projects={projects} />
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
