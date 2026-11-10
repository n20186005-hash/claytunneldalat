import type { PhotoKey } from "../../data/site";

/**
 * English-only expansion pages. Each entry is a standalone search destination;
 * no translation is claimed unless a locale page actually exists.
 */
export type GuideGroupKey = "plan" | "experience" | "nearby" | "itinerary" | "food-stay";

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

/** A concrete stop in an itinerary timetable; times are planning windows. */
export interface GuideTimetableRow {
  time: string;
  stop: string;
  detail: string;
}

/**
 * Page-specific depth added on top of the shared content skeleton. Sections are
 * written per page, never generated from a shared paragraph.
 */
export interface GuideDeepDive {
  sections: GuideSection[];
  timetable?: GuideTimetableRow[];
  timetableNote?: string;
}

export type GuideDeepDiveMap = Record<string, GuideDeepDive>;

export interface GuidePage {
  /** Path without leading/trailing slash. Nested groups keep their prefix. */
  slug: string;
  group: GuideGroupKey;
  title: string;
  description: string;
  h1: string;
  lead: string;
  updated: string;
  photo: PhotoKey;
  photoAlt: string;
  facts?: { label: string; value: string }[];
  sections: GuideSection[];
  faq: GuideFaq[];
  /** Slugs of genuinely related pages (no blanket cross-linking). */
  related: string[];
}

export const GROUP_META: Record<GuideGroupKey, { label: string; kicker: string }> = {
  plan: { label: "Visit planning", kicker: "Before you go" },
  experience: { label: "Sculptures & photography", kicker: "On site" },
  nearby: { label: "Nearby places", kicker: "Around Tuyen Lam" },
  itinerary: { label: "Itineraries", kicker: "Route plans" },
  "food-stay": { label: "Food & stays", kicker: "Eat and sleep" },
};

export const GUIDE_UPDATED = "Checked 10 November 2026";
