import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TopBar from "@/components/layout/TopBar";
import AppointmentModal from "@/components/ui/AppointmentModal";
import ConsentManager from "@/components/consent/ConsentManager";
import { COOKIE_CONSENT_VERSION } from "@/content/legal";
import { CONSENT_KEY } from "@/lib/consent";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "All About Your Health",
  description:
    "Comprehensive, multispecialty care: podiatry, wound care, hyperbaric, regenerative medicine and infectious disease.",
  // public/favicon.ico is a copy of the .ico, for browsers that request it from the site root.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/favicon_io/apple-touch-icon.png",
  },
  manifest: "/favicon_io/site.webmanifest",
  // Google Search Console ownership proof. Keep it: removing it un-verifies the site.
  verification: { google: "R2froqHJYBhsyEsnv-EAvEFAahCm4B5GiIaTEWIAgSo" },
};

const GTM_ID = "GTM-PJPDX4HT";

// Google Tag Manager (which runs Google Analytics 4) is NOT loaded on page load. This
// script runs first on every page: it sets Google Consent Mode v2 defaults to "denied" and
// defines window.__aayhLoadGtm, which loads GTM only if the visitor has allowed analytics,
// either earlier (saved choice, checked here) or now (ConsentManager calls it).
// Any tag added to the GTM container later must also respect consent, or it will run for
// everyone who allowed analytics: add advertising pixels only with a new consent category.
const consentScript = `(function(w,d){
w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments);};
w.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted'});
w.__aayhLoadGtm=function(){if(w.__aayhGtm)return;w.__aayhGtm=1;
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
var f=d.getElementsByTagName('script')[0];f.parentNode.insertBefore(j,f);};
try{var c=JSON.parse(w.localStorage.getItem('${CONSENT_KEY}')||'null');
if(c&&c.v===${COOKIE_CONSENT_VERSION}&&c.analytics){w.gtag('consent','update',{analytics_storage:'granted'});w.__aayhLoadGtm();}}catch(e){}
})(window,document);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentScript }} />
      </head>
      <body>
        {/* No GTM <noscript> fallback: it would track visitors who can't see the cookie banner. */}
        <TopBar />
        <Header />
        {children}
        <Footer />
        <AppointmentModal />
        <ConsentManager />
      </body>
    </html>
  );
}
