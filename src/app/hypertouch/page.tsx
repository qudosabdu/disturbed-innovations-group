"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Play, Check, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { motion } from "framer-motion";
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

    return (
        <main className="bg-white text-[#0A0A0A]">
            <Header />

            {/* Hero Section */}

            <VideoHero
                videoSrc="/assets/videos/Hypertouch_2022.mp4"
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
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        className="grid lg:grid-cols-2 gap-13 items-start"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <motion.span className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-4 block"
                                initial={{ opacity: 0, y: 6 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.05 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                TECHNOLOGY
                            </motion.span>
                            <motion.h2 className="text-2xl text-[#141414] md:text-5xl font-light leading-[1.15] tracking-tight mb-4"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.12 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                Barrier-Free AR <br className="hidden md:block" />
                                Experiences<br />

                            </motion.h2>
                            <motion.p className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal mb-4 max-w-md"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.18 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                HyperTouch removes all barriers to AR engagement. No app
                                downloads, no friction — just seamless augmented reality
                                experiences that work instantly on any smartphone. Point, scan,
                                and experience.
                            </motion.p>

                            {/* Feature Grid */}
                            <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10">
                                {features.map((f, i) => (
                                    <motion.div key={i} className="flex items-center gap-1 md:gap-3 rounded-full "
                                        initial={{ opacity: 0, x: -6 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.42, delay: 0.18 + i * 0.04 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                    >
                                        <Check size={14} className="flex-shrink-0 rounded-full p-1 bg-[#141414]/10 text-[#141414]" strokeWidth={2} />
                                        <span className="text-xs md:text-sm text-[#737373] font-normal">{f.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <a
                                href="/contact"
                                className="font-normal border-[#141414]/10 text-[15px] bg-[#FFFFFF]/80 text-[#141414] hover:bg-white hover:shadow-lg px-6 py-3 rounded-full  transition-all border-1"
                            >
                                Request a Demo
                            </a>
                        </motion.div>

                        {/* Hologram Visual */}
                        <motion.div
                            className="bg-[#C4C4C4] rounded-2xl overflow-hidden flex items-center justify-center h-[500px]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <Image
                                src={Assets.HyperTouchTechnology}
                                alt="Hypertouch holographic technology"
                                className="w-full h-full object-cover rounded-2xl"
                                width={600}
                                height={500}
                            />
                        </motion.div>
                    </motion.div>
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
                        From in-house <br className="hidden md:block" />
                        to full house
                    </>
                }
                paragraphs={[
                    "If the ideal creative team for building your brand does not work at Disturbed, they likely work with Disturbed. Our extended, full-house team includes 10,000+ curated creative freelancers from 100+ countries.",
                    "So when your brief requires very specific creative skills, knowledge of a rare language, or niche industry expertise, you still get the full package through Disturbed and don't need to shop around."
                ]}
                brands={assets.brands}
                gapClass="gap-16"
            />

            <Footer />
        </main>
    );
}