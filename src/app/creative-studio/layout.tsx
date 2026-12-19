import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Creative Studio — 3D, CGI & Motion Content",
  description:
    "DIG Creative Studio produces 8K 3D, CGI, anamorphic and motion content for holographic displays, digital out-of-home and brand activations, from concept and storyboard to final render.",
  path: "/creative-studio",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
