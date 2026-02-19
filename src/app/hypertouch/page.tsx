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
    "Interactive Product Launches",
    "Touch-Based Brand Activations",
    "Immersive Event Experiences",
    "Retail Touch Displays",
];

export default function HypertouchPage() {
    const [activeApp, setActiveApp] = useState(0);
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
            <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
                <video
                    ref={videoRef}
                    src="/assets/videos/Hypertouch_2022.mp4"
                    autoPlay
                    muted={isMuted}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-4 lg:p-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="glass-card bg-black/40 backdrop-blur-lg rounded-2xl p-8 md:p-10 max-w-xl border border-white/10">
                            <Image src={Assets.HyperTouch} alt="Hypertouch Logo" width={188} height={32} />
                            <motion.h1 className="text-xl md:text-2xl font-light text-white leading-[1.15] tracking-tight my-3"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.08 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                App-free augmented reality experiences
                            </motion.h1>
                            <motion.p className="text-white/70 text-sm font-normal  leading-relaxed mb-3 max-w-md font-light"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.16 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                Seamless AR directly into consumers hands—noapp downloads required.
                            </motion.p>
                            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                                <DialogTrigger asChild>
                                    <button className="inline-flex items-center gap-2 border border-white/20 bg-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors hover:bg-white/10">
                                        <Play size={14} fill="white" />
                                        Watch Showreel
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl w-full p-0 bg-black">
                                    <DialogHeader className="sr-only">
                                        <DialogTitle>Hypertouch Showreel</DialogTitle>
                                    </DialogHeader>
                                    <video
                                        ref={modalVideoRef}
                                        src="/assets/videos/Hypertouch_2022.mp4"
                                        controls
                                        className="w-full h-auto"
                                    />
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </div>
                {/* speaker mute icon */}
                <button onClick={toggleMute} className="absolute bottom-6 right-6 md:bottom-12 md:right-12 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
            </section>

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
            <section className="p-24 md:p-32 " style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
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
                            <motion.span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-4 block"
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
                                Barrier-Free AR<br />
                                Experiences<br />

                            </motion.h2>
                            <motion.p className="text-[#737373] text-lg leading-relaxed font-normal mb-4 max-w-md"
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
                                    <motion.div key={i} className="flex items-center gap-3 rounded-full "
                                        initial={{ opacity: 0, x: -6 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.42, delay: 0.18 + i * 0.04 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                    >
                                        <Check size={14} className="flex-shrink-0 rounded-full p-1 bg-[#141414]/10 text-[#141414]" strokeWidth={2} />
                                        <span className="text-sm text-[#737373] font-normal">{f.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <a
                                href="/contact"
                                className="btn-primary font-normal text-[15px] bg-[#FFFFFF]/80 text-[#141414] hover:bg-white hover:shadow-lg px-6 py-3 rounded-full font-medium transition-all border-[#1414141A]/10 border-2"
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

            <section className="relative overflow-hidden py-5 md:py-10 px-6 md:px-12 lg:px-32 bg-[#141414]">
                <div className="absolute top-0 left-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 0% 0%, #6E0CC3 0%, #141414 50%)", filter: "blur(150px)" }}></div>
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 100% 100%, #6E0CC3 0%, #141414 50%)", filter: "blur(150px)" }}></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Header */}
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <motion.span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#FFFFFF] mb-4 block"
                            initial={{ opacity: 0, y: 6 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.04 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            APPLICATIONS
                        </motion.span>
                        <motion.h2 className="text-3xl text-white md:text-5xl font-medium leading-[1.15] tracking-tight mb-4"
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            Unlimited possibilities
                        </motion.h2>
                        <motion.p className="text-[#737373] text-[17px] font-normal max-w-lg mx-auto leading-relaxed"
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.16 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            With no boundaries and unlimited potential for 3D projects, we will transport you
                            into new worlds of creative exploration.
                        </motion.p>
                    </motion.div>

                    {/* Applications List + Image */}
                    <motion.div
                        className="grid lg:grid-cols-2 gap-12 items-start"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#FFFFFF] mb-5 block">
                                ALL APPLICATIONS
                            </span>
                            <div className="flex flex-col">
                                {applications.map((app, i) => (
                                    <motion.button
                                        key={i}
                                        onClick={() => setActiveApp(i)}
                                        className={`text-left py-5 border-b border-[#E6E6E6] transition-all duration-300 ${activeApp === i
                                                ? "text-[#FFFFFF] font-medium"
                                                : "text-[#71717A] hover:text-[#FFFFFF]"
                                            }`}
                                        initial={{ opacity: 0, x: -8 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.45, delay: 0.12 + i * 0.05 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                    >
                                        <span className="text-lg">{app}</span>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            className="rounded-2xl overflow-hidden"
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <img
                                src={assets.applications[activeApp]}
                                alt={applications[activeApp]}
                                className="w-full aspect-[4/3] object-cover transition-all duration-500"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-24">
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 50%, #F3E8FF 100%)", zIndex: 0 }}></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <motion.span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-2 block"
                            initial={{ opacity: 0, y: 6 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.03 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            GALLERY
                        </motion.span>
                        <motion.h2 className="text-3xl md:text-5xl font-light text-[#141414] leading-[1.15] tracking-tight mb-2"
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.09 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            Our Work in Action
                        </motion.h2>
                        <motion.p className="text-[#737373] text-lg font-normal max-w-2xl mx-auto leading-relaxed"
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.14 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            Explore our portfolio of breathtaking holographic installations and experiences.
                        </motion.p>
                    </motion.div>

                    {/* Gallery Grid */}
                    <motion.div
                        className="relative"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.25 }}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.6, staggerChildren: 0.12 }
                            }
                        }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {assets.gallery.slice(galleryIndex, galleryIndex + 3).map((img, i) => (
                                <motion.div
                                    key={i}
                                    className="rounded-2xl overflow-hidden aspect-[4/3]"
                                    variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
                                >
                                    <img
                                        src={img.src}
                                        alt={`Gallery ${i + 1}`}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </motion.div>
                            ))}
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={() => setGalleryIndex((galleryIndex - 1 + assets.gallery.length) % assets.gallery.length)}
                            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => setGalleryIndex((galleryIndex + 1) % assets.gallery.length)}
                            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* From In-House to Full House Section */}
            <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#141414]">
                <div className="absolute top-0 left-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 0% 0%, rgba(110,12,195,0.4) 0%, transparent 100%)", filter: "blur(150px)", zIndex: 1 }}></div>
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 100% 100%, rgba(110,12,195,0.4) 0%, transparent 100%)", filter: "blur(150px)", zIndex: 1 }}></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        className="grid lg:grid-cols-2 gap-16 items-start mb-16"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.08 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <motion.h2 className="text-3xl md:text-5xl text-white font-light leading-[1.15] tracking-tight mb-8"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.12 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                From in-house<br />
                                to full house
                            </motion.h2>
                            <motion.a
                                href="/contact"
                                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:opacity-70 transition-opacity"
                                initial={{ opacity: 0, y: 6 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.18 }}
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                Work with us
                                <ArrowRight size={14} />
                            </motion.a>
                        </motion.div>

                        <motion.div className="space-y-6"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.16 }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <motion.p className="text-[#71717A] text-[15px] leading-relaxed font-light"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                If the ideal creative team for building your brand does not work
                                at Disturbed, they likely work with Disturbed. Our extended, full-house
                                team includes 10,000+ curated creative freelancers from 100+ countries.
                            </motion.p>
                            <motion.p className="text-[#71717A] text-[15px] leading-relaxed font-light"
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.24 }}
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                So when your brief requires very specific creative skills,
                                knowledge of a rare language, or niche industry expertise, you
                                still get the full package through Disturbed and don&apos;t need to
                                shop around.
                            </motion.p>
                        </motion.div>
                    </motion.div>

                    {/* Brand Logos */}
                    <div className="flex items-center justify-center gap-12 flex-wrap opacity-60">
                        {assets.brands.map((logo, i) => (
                            <Image
                                key={i}
                                src={logo}
                                alt="Brand logo"
                                width={32}
                                height={32}
                                className="h-6 md:h-8 w-auto object-contain grayscale"
                            />
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}