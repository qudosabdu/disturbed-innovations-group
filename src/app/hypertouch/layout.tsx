import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HyperTouch — Interactive Touch Brand Experiences",
  description:
    "HyperTouch by Disturbed Innovations Group turns brand activations into hands-on interactive experiences that drive dwell time, engagement and data capture.",
  path: "/hypertouch",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
