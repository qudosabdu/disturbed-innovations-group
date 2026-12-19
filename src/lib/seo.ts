import type { Metadata } from "next";

export const SITE_URL = "https://www.disturbedinnovationsgroup.com";
export const SITE_NAME = "Disturbed Innovations Group";
export const SITE_SHORT_NAME = "DIG";
export const SITE_DESCRIPTION =
  "Disturbed Innovations Group (DIG) creates bold experiential moments across retail, live events, public spaces, music, sampling activations and bespoke brand experiences, powered by HyperGram 3D holographic displays and HyperTouch interactive technology.";

export const SITE_KEYWORDS = [
  "Disturbed Innovations Group",
  "DIG",
  "Disturbed Media Group",
  "experiential marketing agency",
  "experiential agency London",
  "brand activations",
  "brand experiences",
  "sampling activations",
  "retail activations",
  "live event activations",
  "3D holographic display",
  "hologram advertising",
  "HyperGram",
  "HyperTouch",
  "interactive touchscreen experiences",
  "8K 3D content",
  "creative studio CGI",
  "anamorphic 3D",
];

export const SOCIAL_LINKS = [
  "https://www.instagram.com/disturbedmediagroup/",
  "https://www.linkedin.com/company/disturbedmediagroup/",
];

/** Builds consistent per-page metadata (title, description, canonical, OG, Twitter). */
export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const url = path === "/" ? "/" : path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: [SITE_SHORT_NAME, "Disturbed Media Group"],
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      description: SITE_DESCRIPTION,
      email: "info@disturbedmediagroup.com",
      sameAs: SOCIAL_LINKS,
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "2nd Floor, College House, 17 King Edwards Rd",
          addressLocality: "Ruislip",
          postalCode: "HA4 7AE",
          addressCountry: "GB",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "The Offices 3, One Central, World Trade Centre",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+44 20 3034 1794",
        email: "info@disturbedmediagroup.com",
        contactType: "sales",
        areaServed: ["GB", "AE", "Worldwide"],
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: SITE_SHORT_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-GB",
    },
  ],
};
