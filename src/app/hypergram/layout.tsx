import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HyperGram — 3D Holographic Display Advertising",
  description:
    "HyperGram by Disturbed Innovations Group: life-sized 3D holographic displays with 8K Ultra-HD content that stop audiences in retail, events and public spaces.",
  path: "/hypergram",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
