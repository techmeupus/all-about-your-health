// Facts shared by the legal pages, the footer, the cookie banner and the forms.
// Change them here, not in the pages. Every policy reads from this file.
import { site } from "@/content/site";

export const legal = {
  // Confirm the exact registered name (with any "P.A.", "LLC" etc.) on sunbiz.org.
  entity: "All About Feet & Legs",
  tradeName: site.name, // "All About Your Health"
  // Date shown as "Last updated" on all three policies. Change it whenever a policy changes.
  updated: "December 15, 2026",
  domain: "staugustinefootdoctor.com",
  address: site.contact.fullAddress,
  phone: site.contact.phone,
  phoneHref: site.contact.phoneHref,
  email: site.contact.email,
  links: {
    privacy: "/privacy-policy",
    terms: "/terms-and-conditions",
    cookies: "/cookie-policy",
  },
};

// Bump this when the consent wording on the appointment form changes. It is saved with
// each submission, so you can tell which wording a patient agreed to.
export const FORM_CONSENT_VERSION = "2026-12-15";

// Bump this when cookie categories or vendors change. Visitors whose saved choice has an
// older version are asked again.
export const COOKIE_CONSENT_VERSION = 1;
