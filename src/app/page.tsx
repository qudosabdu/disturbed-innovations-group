import HeaderAnimated from "@/components/sections/HeaderAnimated";
// import HeroSection from "@/components/sections/hero";
import MarqueeBanner from "@/components/sections/marquee-banner";
import TopProjectsAnimated from "@/components/sections/TopProjectsAnimated";
import KeyBenefits from "@/components/sections/key-benefits";
import BrandGrid from "@/components/sections/brand-grid";
import Philosophy from "@/components/sections/philosophy";
import LocationActivations from "@/components/sections/location-activations";
import FeaturedProjectsSlider from "@/components/sections/featured-projects-slider";
import Footer from "@/components/sections/footer";
import BrandServicesSection from "@/components/sections/brand-services-section";
import Assets from "@/lib/assests";
import VideoHero from "@/components/sections/VideoHero";
import SectionReveal from "@/components/sections/SectionReveal";

const projects = [
  {
    title: "UEFA Women's Euros 2025",
    description: "Immersive holographic displays across 10+ stadiums reaching 500,000+ attendees.",
    image: Assets.UEFA,
    tags: ["Sports", "Holographic", "Events"],
    href: "/projects",
    additionalImages: [Assets.HyperGram],
  },
  {
    title: "Amazon",
    description: "Interactive AR experiences transforming retail spaces globally.",
    image: Assets.amazonImage,
    tags: ["Retail", "AR", "Global"],
    href: "/projects",
  },
  {
    title: "Pepsi",
    description: "Engaging brand activations at major events worldwide.",
    image: Assets.PepsiCo,
    tags: ["Beverage", "Events", "Experiential"],
    href: "/projects",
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
      <HeaderAnimated />
      <VideoHero
        heroSrc="/assets/videos/2026_Jan_Hy_pergram_Hero_15.webm"
        modalSrc="/assets/videos/2026_Jan_Hy_pergram _Showreel.webm"
        videoSrc="/assets/videos/2026_Jan_Hy_pergram _Showreel.webm"
        layout="minimal"
        playVariant="floating"
        pauseWhenOutOfView
        autoOpenAfter={15000}
      />
      <MarqueeBanner />
      <TopProjectsAnimated projects={projects} />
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
