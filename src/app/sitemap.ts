import type { MetadataRoute } from "next";
import { providers } from "@/content/providers";
import { services } from "@/content/services";

export const dynamic = "force-static"; // required for the static export build

const SITE_URL = "https://staugustinefootdoctor.com";

// Served at /sitemap.xml. Placeholder pages are left out: add "/blogs" once there are posts.
// Service pages join automatically when their comingSoon flag is removed.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    "/providers",
    "/contact",
    ...services.filter((s) => !s.comingSoon).map((s) => `/services/${s.slug}`),
    ...providers.map((p) => `/providers/${p.slug}`),
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
  ];

  // Trailing slashes match next.config.ts, so no listed URL redirects.
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? path : `${path}/`}` }));
}
