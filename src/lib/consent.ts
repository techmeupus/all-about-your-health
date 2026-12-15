// Cookie consent state, kept in the visitor's browser (localStorage).
// The inline script in app/layout.tsx reads the same key before the page renders, so
// Google Tag Manager only loads for visitors who have allowed analytics.
import { COOKIE_CONSENT_VERSION } from "@/content/legal";

export const CONSENT_KEY = "aayh_consent";
export const CONSENT_CHANGE_EVENT = "aayh:consent-change";
export const OPEN_SETTINGS_EVENT = "aayh:open-cookie-settings";

export type ConsentMethod = "accept_all" | "reject_all" | "custom" | "gpc";

export type Consent = {
  v: number; // COOKIE_CONSENT_VERSION when the choice was made
  analytics: boolean; // Google Analytics 4 through Google Tag Manager
  maps: boolean; // Google Maps embed on the contact page
  ts: string; // when the choice was made (ISO 8601)
  method: ConsentMethod;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __aayhLoadGtm?: () => void;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    return c && c.v === COOKIE_CONSENT_VERSION ? c : null;
  } catch {
    return null; // storage blocked (private mode, embedded view): ask again
  }
}

export function makeConsent(analytics: boolean, maps: boolean, method: ConsentMethod): Consent {
  return { v: COOKIE_CONSENT_VERSION, analytics, maps, ts: new Date().toISOString(), method };
}

// Saves the choice and applies it: loads GTM when analytics is newly allowed, and when it is
// withdrawn, removes the analytics cookies and reloads so the already-running tag stops.
export function saveConsent(next: Consent) {
  const prev = readConsent();
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
  } catch {
    // Not stored; the choice still applies until the page is left.
  }

  window.gtag?.("consent", "update", {
    analytics_storage: next.analytics ? "granted" : "denied",
  });
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_CHANGE_EVENT, { detail: next }));

  if (next.analytics) {
    window.__aayhLoadGtm?.();
  } else if (prev?.analytics || document.cookie.includes("_ga")) {
    clearAnalyticsCookies();
    window.location.reload();
  }
}

// Deletes Google Analytics cookies (_ga, _ga_<id>, _gid, _gat) for this host and its parent domain.
export function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach((pair) => {
    const name = pair.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat)/.test(name)) return;
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
