import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Experiential Marketing Agency",
  description:
    "Meet Disturbed Innovations Group (DIG): an experiential agency that concepts, engineers, executes and amplifies bold brand activations in shopping malls, train stations, music events and sports arenas.",
  path: "/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
