"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Play, Check, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";
import TopProjects from "@/components/sections/top-projects";
import Assets from "@/lib/assests";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import VideoHero from "@/components/sections/VideoHero";
import GradientBackground from "@/components/GradientBackground";
import ApplicationsSection from "@/components/sections/ApplicationsSection";
import FullHouseSection from "@/components/sections/FullHouseSection";
import GallerySection from "@/components/sections/GallerySection";

const assets = {
    hero: Assets.HyperTouchBg,
    hologram: Assets.HyperTouchTechnology,
    gallery: [
        Assets.HypertouchGallery1,
        Assets.HypertouchGallery2,
        Assets.HypertouchGallery3,
    ],
    applications: [
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
        "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600&q=80",
    ],
    brands: [
        Assets.PepsiW,
        Assets.WWEW,
        Assets.SamsungW,
        Assets.VodafoneW,
        Assets.NestleW,
        Assets.UniversalW,
        Assets.RedBullW,
    ],
};

const features = [
    { icon: "✓", text: "No app downloads required" },
    { icon: "✓", text: "Geo-location targeting" },
    { icon: "✓", text: "Gamification features" },
    { icon: "✓", text: "Social media integration" },
    { icon: "✓", text: "iOS & Android compatible" },
    { icon: "✓", text: "In-experience purchases" },
    { icon: "✓", text: "Measure ROI" },
    { icon: "✓", text: "Real-time analytics" },
];

const applications = [
    "No App download needed",
    "Gamification",
    "Blend the digital and physical world",
    "Marketing Campaigns",
];

export default function HypertouchPage() {

    const [galleryIndex, setGalleryIndex] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);
    const modalVideoRef = useRef<HTMLVideoElement>(null);
    const heroRef = useRef<HTMLElement | null>(null);
    const techSectionRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const isHeroVisibleRef = useRef<boolean>(false);
    const [isHeroVisible, setIsHeroVisible] = useState(false);

    // Observe hero visibility and control autoplay / modal timer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const visible = entry.isIntersecting;
                    setIsHeroVisible(visible);
                    isHeroVisibleRef.current = visible;

                    const v = videoRef.current;
                    if (v) {
                        if (visible) v.play();
                        else v.pause();
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) observer.observe(heroRef.current);

        return () => {
            if (heroRef.current) observer.unobserve(heroRef.current);
        };
    }, []);

    // Start/clear modal timer only when hero is visible
    useEffect(() => {
        // clear any existing timer
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        if (isHeroVisible && !isModalOpen && videoRef.current) {
            timerRef.current = setTimeout(() => {
                if (isHeroVisibleRef.current && videoRef.current) {
                    videoRef.current.pause();
                    setIsModalOpen(true);
                }
            }, 15000);
        }

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [isHeroVisible, isModalOpen]);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };

    useEffect(() => {
        if (prefersReducedMotion()) return;
        let ctx: { revert: () => void } | undefined;
        loadGSAP().then((gsap) => {
            if (!techSectionRef.current) return;
            const g = gsap as any;
            const label = techSectionRef.current.querySelector('[data-tech-label]');
            const heading = techSectionRef.current.querySelector('[data-tech-heading]');
            const para = techSectionRef.current.querySelector('[data-tech-para]');
            const feats = techSectionRef.current.querySelectorAll('[data-tech-feature]');
            const cta = techSectionRef.current.querySelector('[data-tech-cta]');
            const right = techSectionRef.current.querySelector('[data-tech-right]');

            g.set(label, { y: 30, autoAlpha: 0 });
            g.set(heading, { y: 45, autoAlpha: 0 });
            g.set(para, { y: 35, autoAlpha: 0 });
            g.set(feats, { y: 25, autoAlpha: 0 });
            g.set(cta, { y: 20, autoAlpha: 0 });
            g.set(right, { x: 60, autoAlpha: 0 });

            ctx = g.context(() => {
                const tl = g.timeline({
                    scrollTrigger: {
                        trigger: techSectionRef.current,
                        start: 'top 85%',
                        end: 'bottom 60%',
                        scrub: 1.8,
                    },
                });
                tl.to(label, { y: 0, autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0);
                tl.to(heading, { y: 0, autoAlpha: 1, duration: 1.4, ease: 'power2.out' }, 0.3);
                tl.to(para, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0.7);
                tl.to(feats, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out', stagger: 0.15 }, 1.1);
                tl.to(cta, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 2.5);
                tl.to(right, { x: 0, autoAlpha: 1, duration: 1.6, ease: 'power2.out' }, 0.2);
            }, techSectionRef.current);
        });
        return () => ctx?.revert();
    }, []);

    return (
        <main className="bg-white text-[#0A0A0A]">
            <Header />

            {/* Hero Section */}

            <VideoHero
                heroSrc="/assets/videos/Hypertouch_2022_15.webm"
                modalSrc="/assets/videos/Hypertouch_2022.webm"
                videoSrc="/assets/videos/Hypertouch_2022.webm"
                layout="minimal"
                playVariant="glass"
                pauseWhenOutOfView
                showGlassCard
                autoOpenAfter={15000}
                logoSrc={Assets.HyperTouch}
                logoWidth={180}
                logoHeight={30}
                title="App-free augmented reality experiences"
                description="Seamless AR directly into consumers hands—no app downloads required."
            />

            {/* Featured Projects Section */}
            <TopProjects
                projects={[
                    {
                        title: "Cristiano Ronaldo",
                        description: "We created a HyperTouch campaign for Unilever, directly in collaboration with Cristiano Ronaldo.",
                        image: Assets.HyperTouch1,
                        tags: ["Sports", "Holographic", "Events"],
                        href: "/projects/uefa-womens-euros",

                    },
                    {
                        title: "Mattel",
                        description: "The experience delivered for Mattel, in Europe, was forthe iconic ‘Barbie’ brand and their ‘Dreamhouse’ playset.",
                        image: Assets.HyperTouch2,
                        tags: ["Retail", "AR", "Global"],
                        href: "/projects/amazon-retail",
                    },
                    {
                        title: "Xiaomi",
                        description: "We worked with Xiaomi for their European launch of their new ‘Redmi Note 10’ 5G smartphone.",
                        image: Assets.HyperTouch3,
                        tags: ["Beverage", "Events", "Experiential"],
                        href: "/projects/pepsi-campaign",

                    },
                ]}
            />

            {/* Technology Section */}
            <section className="px-6 md:px-10 py-10 lg:p-32 " style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
                <div ref={techSectionRef} className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-13 items-start">
                        <div>
                            <span data-tech-label className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-4 block">
                                TECHNOLOGY
                            </span>
                            <h2 data-tech-heading className="text-2xl text-[#141414] md:text-5xl font-light leading-[1.15] tracking-tight mb-4">
                                Barrier-Free AR <br className="hidden md:block" />
                                Experiences<br />

                            </h2>
                            <p data-tech-para className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal mb-4 max-w-md">
                                HyperTouch removes all barriers to AR engagement. No app
                                downloads, no friction — just seamless augmented reality
                                experiences that work instantly on any smartphone. Point, scan,
                                and experience.
                            </p>

                            {/* Feature Grid */}
                            <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10">
                                {features.map((f, i) => (
                                    <div key={i} data-tech-feature className="flex items-center gap-1 md:gap-3 rounded-full ">
                                        <Check size={14} className="flex-shrink-0 rounded-full p-1 bg-[#141414]/10 text-[#141414]" strokeWidth={2} />
                                        <span className="text-xs md:text-sm text-[#737373] font-normal">{f.text}</span>
                                    </div>
                                ))}
                            </div>

                            <a
                                data-tech-cta
                                href="/contact"
                                className="font-normal border-[#141414]/10 text-[15px] bg-[#FFFFFF]/80 text-[#141414] hover:bg-white hover:shadow-lg px-6 py-3 rounded-full  transition-all border-1"
                            >
                                Request a Demo
                            </a>
                        </div>

                        {/* Hologram Visual */}
                        <div
                            data-tech-right
                            className="bg-[#C4C4C4] rounded-2xl overflow-hidden flex items-center justify-center h-[500px]"
                        >
                            <Image
                                src={Assets.HyperTouchTechnology}
                                alt="Hypertouch holographic technology"
                                className="w-full h-full object-cover rounded-2xl"
                                width={600}
                                height={500}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* APPLICATIONS */}
            <ApplicationsSection
                title="AR without boundaries"
                description="From product packaging to large-scale events, HyperTouch brings the power of AR to every touchpoint."
                applications={applications}
                imageSrc={Assets.DancingRobot.src}
                staggerItems
            />




            {/* Gallery Section */}
            <GallerySection
                title="Our Work in Action"
                description="Explore our portfolio of innovative AR experiences and activations."
                images={assets.gallery}
            />

            {/* From In-House to Full House Section */}
            <FullHouseSection
                title={
                    <>
                        Full House
                        {/* <br className="hidden md:block" />
                        to full house */}
                    </>
                }
                paragraphs={[
                    "World class creativity, without limitations.",
                    "Our in house creative and innovation team develops bold concepts designed to capture attention and deliver real world impact.",
                    "When a brief demands highly specialised technical execution, advanced visual effects, immersive engineering, or niche expertise, we collaborate with a trusted network of globally recognised specialist studios responsible for some of the world’s most iconic experiential and visual campaigns.",
                    "This means every project gets the right minds behind it, whether developed entirely in house or powered by our extended innovation network, all delivered seamlessly through Disturbed Innovations Group."
                ]}
                brands={assets.brands}
                gapClass="gap-16"
            />

            <Footer />
        </main>
    );
}