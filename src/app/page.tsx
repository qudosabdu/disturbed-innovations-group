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
import VideoHero from "@/components/sections/VideoHero";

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

const locations = [
  {
    title: "Shopping Malls",
    description: "High-traffic retail environments",
    image: Assets.ShoppingMall.src,
  },
  {
    title: "Train Stations",
    description: "Commuter touchpoints",
    image: Assets.TrainStation.src,
  },
  {
    title: "Music Events",
    description: "Festival & concert activations",
    image: Assets.MusicEvents.src,
  },
  {
    title: "Sports Arenas",
    description: "High-energy fan engagement",
    image: Assets.SportArena.src,
  },
];

export default function Home() {
  const mainBg = "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)";

  return (
    <main className="min-h-screen" style={{ background: mainBg }}>
      <Header />
      <VideoHero
        videoSrc="/assets/videos/Hypertouch_2022.mp4"
        layout="minimal"
        playVariant="floating"
        pauseWhenOutOfView
        autoOpenAfter={15000}
      />
      <MarqueeBanner />
      <TopProjects projects={projects} />
      <KeyBenefits />
      <BrandGrid />
      <Philosophy />
      <BrandServicesSection />
      <LocationActivations locations={locations} />
      <FeaturedProjectsSlider />
      <Footer />
    </main>
  );
}
