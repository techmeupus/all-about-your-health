"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cookie, X } from "lucide-react";
import { legal } from "@/content/legal";
import {
  CONSENT_CHANGE_EVENT,
  makeConsent,
  OPEN_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/consent";

// Cookie banner and the "Cookie settings" panel. Optional tools (Google Analytics through
// Google Tag Manager, and the Google Maps embed) stay off until the visitor turns them on.
// A browser that sends the Global Privacy Control signal is treated as "Reject" without
// showing the banner; the visitor can still change it in Cookie settings.

const btn =
  "inline-flex h-11 items-center justify-center rounded-[10px] px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";
const btnSolid = `${btn} bg-teal text-white hover:bg-teal-bright`;
const btnOutline = `${btn} border-[1.5px] border-navy text-navy hover:border-teal hover:bg-teal hover:text-white`;

export default function ConsentManager() {
  const [bannerOpen, setBannerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [maps, setMaps] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const current = readConsent();
    if (current) {
      setAnalytics(current.analytics);
      setMaps(current.maps);
    } else if (navigator.globalPrivacyControl === true) {
      saveConsent(makeConsent(false, false, "gpc"));
    } else {
      setBannerOpen(true);
    }

    function openSettings() {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMaps(c?.maps ?? false);
      setSettingsOpen(true);
    }
    function onChange(e: Event) {
      const c = (e as CustomEvent<Consent>).detail;
      setAnalytics(c.analytics);
      setMaps(c.maps);
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
      window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
    };
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (settingsOpen && !d.open) d.showModal();
    if (!settingsOpen && d.open) d.close();
  }, [settingsOpen]);

  function decide(a: boolean, m: boolean, method: Consent["method"]) {
    setBannerOpen(false);
    setSettingsOpen(false);
    saveConsent(makeConsent(a, m, method));
  }

  return (
    <>
      {bannerOpen && (
        <section
          aria-label="Cookie choices"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white shadow-[0_-12px_40px_-20px_rgb(11_59_112/0.45)]"
        >
          <div className="container-site flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex gap-3 lg:flex-1">
              <Cookie aria-hidden className="mt-0.5 hidden size-6 shrink-0 text-teal sm:block" strokeWidth={1.6} />
              <p className="text-sm leading-relaxed text-body">
                We&apos;d like to use Google Analytics cookies to see how visitors use this site, and to
                show a Google map on our contact page. Both are optional and stay off unless you allow
                them. We don&apos;t use advertising cookies, and we never put what you type into our
                forms into analytics. See our{" "}
                <Link href={legal.links.cookies} className="font-semibold text-teal underline underline-offset-2">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap lg:shrink-0">
              <button type="button" className={btnOutline} onClick={() => decide(false, false, "reject_all")}>
                Reject non-essential
              </button>
              <button
                type="button"
                className={btnOutline}
                onClick={() => {
                  setAnalytics(false);
                  setMaps(false);
                  setSettingsOpen(true);
                }}
              >
                Customize
              </button>
              <button type="button" className={btnSolid} onClick={() => decide(true, true, "accept_all")}>
                Accept all
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-settings-title"
        onClose={() => setSettingsOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSettingsOpen(false);
        }}
        className="m-auto max-h-[92vh] w-[min(94vw,620px)] overflow-y-auto rounded-[16px] bg-white p-0 shadow-2xl backdrop:bg-navy-deep/60"
      >
        {settingsOpen && (
          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              aria-label="Close cookie settings"
              className="absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full text-navy hover:bg-blue-light focus-visible:outline-2 focus-visible:outline-teal"
            >
              <X aria-hidden className="size-5" />
            </button>
            <h2 id="cookie-settings-title" className="pr-10 text-2xl font-bold">
              Cookie settings
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Choose which optional tools this site may use in this browser. You can change this at
              any time from &ldquo;Cookie settings&rdquo; at the bottom of every page.
            </p>

            <fieldset className="mt-6 space-y-4">
              <legend className="sr-only">Cookie categories</legend>

              <div className="rounded-[12px] border border-line bg-cyan-pale p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-heading font-bold text-navy">Strictly necessary</span>
                  <span className="text-xs font-semibold text-muted">Always on</span>
                </div>
                <p className="mt-2 text-sm text-body">
                  Saves your cookie choice in your browser&apos;s storage so we don&apos;t ask again on
                  every page. It doesn&apos;t identify you and isn&apos;t sent to anyone.
                </p>
              </div>

              <Toggle
                id="consent-analytics"
                label="Analytics"
                checked={analytics}
                onChange={setAnalytics}
                text="Google Analytics, loaded through Google Tag Manager, counts visits and shows which pages people view, where visitors come from, and how they move around the site. It sets _ga cookies. Google receives your IP address and device details."
              />
              <Toggle
                id="consent-maps"
                label="Embedded maps"
                checked={maps}
                onChange={setMaps}
                text="Shows the Google map on our contact page. Google may set its own cookies when the map loads. With this off, you can still load the map once with a click, or open it in Google Maps."
              />
            </fieldset>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" className={btnOutline} onClick={() => decide(false, false, "reject_all")}>
                Reject non-essential
              </button>
              <button type="button" className={btnOutline} onClick={() => decide(analytics, maps, "custom")}>
                Save my choices
              </button>
              <button type="button" className={btnSolid} onClick={() => decide(true, true, "accept_all")}>
                Accept all
              </button>
            </div>
            <p className="mt-4 text-xs text-muted">
              Details:{" "}
              <Link href={legal.links.cookies} className="text-teal underline" onClick={() => setSettingsOpen(false)}>
                Cookie Policy
              </Link>{" "}
              ·{" "}
              <Link href={legal.links.privacy} className="text-teal underline" onClick={() => setSettingsOpen(false)}>
                Privacy Policy
              </Link>
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}

function Toggle({
  id,
  label,
  text,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  text: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="rounded-[12px] border border-line p-4">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="font-heading font-bold text-navy">
          {label}
        </label>
        <input
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-describedby={`${id}-desc`}
          className="size-5 accent-teal"
        />
      </div>
      <p id={`${id}-desc`} className="mt-2 text-sm text-body">
        {text}
      </p>
    </div>
  );
}
