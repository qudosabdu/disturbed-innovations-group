import type { Metadata } from "next";
import { pageMetadata, SITE_URL, SITE_NAME } from "@/lib/seo";
import { PROJECT_SEO } from "@/lib/project-seo";

type Props = { children: React.ReactNode; params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(PROJECT_SEO).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECT_SEO[slug];
  if (!p) return { title: "Project", robots: { index: false, follow: true } };
  return pageMetadata({ title: p.title, description: p.description, path: `/projects/${slug}` });
}

export default async function ProjectLayout({ children, params }: Props) {
  const { slug } = await params;
  const p = PROJECT_SEO[slug];
  const jsonLd = p
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            name: p.title,
            description: p.description,
            url: `${SITE_URL}/projects/${slug}`,
            creator: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@type": "Organization", name: SITE_NAME },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
              { "@type": "ListItem", position: 3, name: p.title, item: `${SITE_URL}/projects/${slug}` },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
      {children}
    </>
  );
}
