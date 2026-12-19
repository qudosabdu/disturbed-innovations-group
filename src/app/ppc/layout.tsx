import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Experiential Marketing & 3D Holographic Activations",
  description:
    "Book a 3D holographic brand activation with Disturbed Innovations Group.",
  path: "/ppc",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
