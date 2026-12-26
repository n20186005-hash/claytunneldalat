# Clay Tunnel Da Lat independent guide

Static Astro 7.2.4 site with four established languages (English root, Vietnamese /vi/, Traditional Chinese /zh/, Korean /ko/) and the existing ticket, transport and highlights routes. Existing policy and 404 pages are preserved.

The English root also carries 36 standalone guide pages (visit planning, sculpture route and photography, ten nearby places, six itineraries, four food/stay pages). They are English-only by design: their hreflang set is self + x-default, and the language menu falls back to each locale's home instead of linking to a translation that does not exist. The home page's `#guides` section is the hub; the Worker slash-route list must be kept in step with `src/content/guides`.

Each guide renders a shared skeleton plus its own content: `src/content/guides/*.ts` holds the base pages, `src/content/guides/deepDive/` holds per-page depth sections, and the six itineraries add a planning timetable. Coverage is asserted at build time — a page without a deep-dive entry fails the build. Rendered body length is roughly 830–1,250 words per page, with the longest itineraries around 1,250.

Use Node24.20.0 and pnpm11.25.0: `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`. The build retains scripts/verify-source.mjs and the lock/supply-chain audit. Dependencies, lockfile and allowBuilds policy are unchanged.

Cloudflare deploy uses the existing connected project's command and config. The source Worker sits in front of the same static ASSETS binding, normalizes existing HTTP/www entrances and known slash routes, and preserves genuine404/noindex/security responses. No DNS, security or domain-binding changes are needed or implied.

Content: dated Maps snapshots and attributed provincial-directory facts, with undated tariffs/hours clearly distinguished from current operator information. No own review ratings or disputed hours schema. Private diagnostics do not belong in this public repository.

The weather section links to the official Xuân Hương – Đà Lạt forecast from Viet Nam’s National Center for Hydro-Meteorological Forecasting. The guide makes no automatic weather requests. Confirm access separately with the operator.

Current scenic assets are explicitly labelled local geometric illustrations under CC0; the PNG social cover is a rasterized copy. Former unverified remote photographic fallbacks are retired. scripts/fetch-real-photos.mjs is an archival reference utility, not a source of approved current assets. See PHOTO-SOURCES.md.

Privacy, cookie and illustration information is available in all four languages within the existing policy pages. No GA or advertising configuration is added. The former optional-cookie UI did not control a service and is retired; no tracking switch is promised. Old service-worker navigation caching is retired without deleting unrelated caches. Historical ci-attempt.log is preserved as an old environment log, not a current validation record.
