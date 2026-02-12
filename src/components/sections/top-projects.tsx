import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Assets from '@/lib/assests';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  additionalImages?: string[];
}

const ProjectCard = ({ title, description, image, tags, href, additionalImages }: ProjectCardProps) => (
  <div className="group">
    <a href={href} className="block group">
      {additionalImages && additionalImages.length > 0 && (
        <div className="flex gap-2 mb-3">
          {additionalImages.map((img, index) => (
            <div key={index} className="flex items-center justify-center">
              <Image
                src={img}
                alt={`Additional image ${index + 1}`}
                width={281}
                height={48}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      )}
      {!additionalImages && <div className="flex gap-2 mb-3"><div className="w-[281px] h-[48px]"></div></div>}
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-5">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <h3 className="text-xl md:text-2xl font-normal text-[#0A0A0A] mb-2 group-hover:text-primary transition-colors leading-[1.3]">
        {title}
      </h3>
      <p className="text-[#71717A] text-sm font-light mb-4 line-clamp-2 leading-[1.6]">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-[12px] font-normal rounded-full bg-[#F4F4F5] text-[#0A0A0A]/60"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  </div>
);

const TopProjects = () => {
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

  return (
    <section className="pt-12 pb-6 md:pt-16 md:pb-8 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        
        <div className="text-center mt-8 md:mt-12">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 text-[#0A0A0A] font-normal hover:translate-x-1 transition-transform duration-300 group text-base"
          >
            <span className="link-animated">More work</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TopProjects;