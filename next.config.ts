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

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  ...(staticExport
    ? {
        output: "export",
        images: { unoptimized: true }, // the image optimizer needs a Node server
      }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
