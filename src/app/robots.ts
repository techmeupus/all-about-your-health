import type { MetadataRoute } from "next";

export const dynamic = "force-static"; // required for the static export build

// Served at /robots.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://staugustinefootdoctor.com/sitemap.xml",
  };
}
