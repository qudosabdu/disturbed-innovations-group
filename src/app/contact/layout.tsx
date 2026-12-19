import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — London & Dubai",
  description:
    "Get in touch with Disturbed Innovations Group to plan your next experiential campaign, 3D holographic activation or brand experience. Offices in London (Ruislip) and Dubai.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
