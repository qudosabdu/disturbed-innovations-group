import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects & Case Studies",
  description:
    "Explore Disturbed Innovations Group case studies: experiential campaigns and 3D holographic activations for WWE, UEFA, PepsiCo, Vodafone, L'Oréal, Nestlé and more.",
  path: "/projects",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
