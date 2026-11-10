import { SITE_URL } from "../config";
import type { Locale } from "../i18n";
import { ATTRACTION as A, NAME_BY_LOCALE } from "../data/site";

const ATTRACTION_ID = `${SITE_URL}/#attraction`;

export interface FaqItem {
  q: string;
  a: string;
}

export function attractionSchema(
  locale: Locale,
  url: string,
  description: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "@id": ATTRACTION_ID,
    name: NAME_BY_LOCALE[locale],
    alternateName: [...A.alternateNames],
    description,
    url: `${SITE_URL}/`,
    mainEntityOfPage: url,

    address: {
      "@type": "PostalAddress",
      streetAddress: "Đường Hoa Hồng, Khu du lịch Hồ Tuyền Lâm",
      addressLocality: A.city,
      addressRegion: A.province,

      addressCountry: A.countryCode,
    },
    hasMap: A.mapUrl,
    touristType: ["Photography", "Sightseeing", "Family"],
    sameAs: [A.mapUrl, A.officialUrl],
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(
  locale: Locale,
  url: string,
  currentLabel: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: NAME_BY_LOCALE[locale],
        item: SITE_URL + localizedHome(locale),
      },
      { "@type": "ListItem", position: 2, name: currentLabel, item: url },
    ],
  };
}

function localizedHome(locale: Locale): string {
  return locale === "en" ? "/" : `/${locale}/`;
}

/**
 * Article graph for the English guide pages. Rating and opening-hours
 * properties are deliberately omitted: neither is verified for this attraction.
 */
export function articleSchema(args: {
  url: string;
  headline: string;
  description: string;
  dateModified: string;
  section?: string;
}) {
  const org = {
    "@type": "Organization",
    name: "Clay Tunnel Da Lat independent guide",
    url: SITE_URL,
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: args.headline,
    description: args.description,
    dateModified: args.dateModified,
    inLanguage: "en",
    mainEntityOfPage: args.url,
    articleSection: args.section,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website` },
    about: { "@type": "TouristAttraction", "@id": ATTRACTION_ID },
    author: org,
    publisher: org,
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: NAME_BY_LOCALE[locale],
    inLanguage: locale === "zh" ? "zh-Hant" : locale,
  };
}
