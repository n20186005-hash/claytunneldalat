import type { GuideDeepDive, GuideDeepDiveMap } from "../types";
import { allGuides } from "../index";
import { planDeepDive } from "./plan";
import { experienceDeepDive } from "./experience";
import { nearbyDeepDive } from "./nearby";
import { itineraryDeepDive } from "./itineraries";
import { foodStayDeepDive } from "./foodStay";
import { extraSections } from "./extras";

const raw: GuideDeepDiveMap = {
  ...planDeepDive,
  ...experienceDeepDive,
  ...nearbyDeepDive,
  ...itineraryDeepDive,
  ...foodStayDeepDive,
};

/** Per-page depth, keyed by slug. Every expansion page must have an entry. */
export const guideDeepDive: GuideDeepDiveMap = Object.fromEntries(
  Object.entries(raw).map(([slug, dive]) => [
    slug,
    {
      ...dive,
      sections: [...dive.sections, ...(extraSections[slug] ?? [])],
    },
  ]),
);

const missing = allGuides.filter((page) => !guideDeepDive[page.slug]);
if (missing.length) {
  throw new Error(
    `Guide deep dives missing for: ${missing.map((page) => page.slug).join(", ")}`,
  );
}

export function deepDiveFor(slug: string): GuideDeepDive | undefined {
  return guideDeepDive[slug];
}
