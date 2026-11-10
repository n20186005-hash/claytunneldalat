import { securityHeaders } from "./security.js";
const known = new Set([
  "/vi",
  "/zh",
  "/ko",
  "/ticket-price",
  "/how-to-get-there",
  "/highlights",
  "/vi/gia-ve",
  "/vi/cach-di",
  "/vi/diem-check-in",
  "/zh/menpiao",
  "/zh/jiaotong",
  "/zh/liangdian",
  "/ko/ticket-price",
  "/ko/how-to-get-there",
  "/ko/highlights",
  "/privacy",
  "/terms",
  "/cookies",
  "/photo-credits",
  // English guide expansion (36 pages)
  "/opening-hours",
  "/best-time-to-visit",
  "/parking",
  "/taxi-grab-guide",
  "/rainy-day-guide",
  "/family-with-kids",
  "/accessibility",
  "/visit-duration",
  "/clay-sculptures",
  "/infinity-lake",
  "/miniature-dalat",
  "/history",
  "/photo-spots",
  "/photography-guide",
  "/couples-guide",
  "/what-to-see",
  "/nearby/tuyen-lam-lake",
  "/nearby/truc-lam-monastery",
  "/nearby/datanla-waterfall",
  "/nearby/dalat-cable-car",
  "/nearby/robin-hill",
  "/nearby/happy-hill",
  "/nearby/dalat-railway-station",
  "/nearby/dalat-cathedral",
  "/nearby/dalat-market",
  "/nearby/lam-vien-square",
  "/itineraries/half-day",
  "/itineraries/full-day",
  "/itineraries/family-day",
  "/itineraries/photo-day",
  "/itineraries/one-day-dalat",
  "/itineraries/two-days-dalat",
  "/food/near-clay-tunnel",
  "/food/tuyen-lam-lake-cafes",
  "/stay/tuyen-lam-lake-hotels",
  "/stay/dalat-city-vs-tuyen-lam",
]);
export async function route(request, env) {
  const url = new URL(request.url);
  const alias =
    url.hostname === "www.claytunneldalat.com" ||
    (url.hostname === "claytunneldalat.com" && url.protocol === "http:");
  if (alias || known.has(url.pathname)) {
    if (alias) {
      url.hostname = "claytunneldalat.com";
      url.protocol = "https:";
      url.port = "";
    }
    if (known.has(url.pathname)) url.pathname += "/";
    return new Response(null, {
      status: 308,
      headers: {
        location: url.toString(),
        "cache-control": "no-store",
        ...securityHeaders,
      },
    });
  }
  const errorDocument = ["/404", "/404/", "/404.html"].includes(url.pathname);
  const assetRequest = errorDocument
    ? new Request(new URL("/404", url), request)
    : request;
  const response = await env.ASSETS.fetch(assetRequest);
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(securityHeaders)) headers.set(k, v);
  const status = errorDocument ? 404 : response.status;
  if (status === 404) {
    headers.set("x-robots-tag", "noindex");
    headers.set("cache-control", "no-store");
  }
  return new Response(request.method === "HEAD" ? null : response.body, {
    status,
    headers,
  });
}
export default { fetch: route };
