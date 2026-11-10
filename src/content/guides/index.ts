import { coreGuides } from "./core";
import { experienceGuides } from "./experience";
import { nearbyGuides } from "./nearby";
import { itineraryGuides } from "./itineraries";
import { foodStayGuides } from "./foodStay";
import { GROUP_META, type GuideGroupKey, type GuidePage } from "./types";

export type { GuideGroupKey, GuidePage, GuideSection, GuideFaq } from "./types";
export { GROUP_META } from "./types";

export const allGuides: GuidePage[] = [
  ...coreGuides,
  ...experienceGuides,
  ...nearbyGuides,
  ...itineraryGuides,
  ...foodStayGuides,
];

/**
 * Existing core pages reachable from guide pages. They resolve as link targets
 * only — they render through their own localized pages, never this template.
 */
const linkOnlyGuides: GuidePage[] = [
  {
    slug: "ticket-price",
    group: "plan",
    title: "Ticket price and opening information",
    description:
      "The provincial directory lists a 30,000–60,000 VND range and 06:00–18:00 hours; the 30 October 2026 Maps snapshot showed 17:00 closing.",
    h1: "Ticket price and opening information",
    lead:
      "Directory-listed fees and hours, and what still needs confirming before you buy.",
    updated: "Checked 30 October 2026",
    photo: "tunnel2",
    photoAlt: "Clay reliefs along the sculpture path at Sculpture Tunnel, Da Lat (historic image)",
    sections: [],
    faq: [],
    related: [],
  },
  {
    slug: "how-to-get-there",
    group: "plan",
    title: "Getting to the Clay Tunnel",
    description:
      "Use the Đường Hoa Hồng address in the Tuyen Lam tourism area and plan the return ride.",
    h1: "Getting to the Clay Tunnel",
    lead: "Address, drop-off and return-transport checks for the Tuyen Lam area.",
    updated: "Checked 30 October 2026",
    photo: "lake",
    photoAlt: "Sculpture park and water feature area in Da Lat (historic image)",
    sections: [],
    faq: [],
    related: [],
  },
];

export const guideBySlug = new Map<string, GuidePage>(
  [...allGuides, ...linkOnlyGuides].map((page) => [page.slug, page]),
);

export function guidePath(slug: string): string {
  return `/${slug}/`;
}

export function guidesByGroup(group: GuideGroupKey): GuidePage[] {
  return allGuides.filter((page) => page.group === group);
}

/** Resolve related slugs, ignoring any that do not exist. */
export function relatedGuides(page: GuidePage): GuidePage[] {
  return page.related
    .map((slug) => guideBySlug.get(slug))
    .filter((item): item is GuidePage => Boolean(item));
}

/** Grouped index used by the home page guide hub. */
export const guideGroups: { key: GuideGroupKey; label: string; pages: GuidePage[] }[] =
  (Object.keys(GROUP_META) as GuideGroupKey[]).map((key) => ({
    key,
    label: GROUP_META[key].label,
    pages: guidesByGroup(key),
  }));
