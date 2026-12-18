import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build -> plain HTML site in /out (shared hosting, see deploy.yml).
// Plain `npm run build` -> normal Next.js server build for `npm start` (Hostinger Node.js hosting).
const staticExport = process.env.STATIC_EXPORT === "1";

// Security headers. A Node.js deployment sends them from here; the static export can't, so
// public/.htaccess sets the same headers for Apache/LiteSpeed hosting.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Other sites see only our domain, never which condition page a visitor came from.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// Old site URLs -> new URLs (301). Static export hosting uses the same list in public/.htaccess.
const redirectList = [
  ["/our-providers", "/providers/"],
  ["/rosana-rodriguez-dpm-top-podiatrist-st-augustine", "/providers/rosana-rodriguez/"],
  ["/wound-care-st-augustine", "/services/wound-care/"],
  ["/john-borzok-dpm-podiatrist-st-augustine", "/providers/john-borzok/"],
  ["/podiatrist-near-me-st-augustine", "/services/podiatry/"],
  ["/yesenia-justiniano-md-woundcare-specialist-st-augustine", "/providers/yesenia-justiniano/"],
  ["/dermatology", "/services/dermatology/"],
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  ...(staticExport
    ? {
        output: "export",
        images: { unoptimized: true }, // the image optimizer needs a Node server
      }
    : {
        async redirects() {
          return redirectList.map(([source, destination]) => ({
            source,
            destination,
            permanent: true,
          }));
        },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
