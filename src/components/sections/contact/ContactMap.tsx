"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";
import { CONSENT_CHANGE_EVENT, readConsent, type Consent } from "@/lib/consent";

// Google Maps embed (no API key needed for the query form). It only loads when the visitor
// has allowed "Embedded maps" in Cookie settings, or clicks "Show map" for this visit,
// because Google can set its own cookies when the map loads.
export default function ContactMap() {
  const [show, setShow] = useState(false);
  const q = encodeURIComponent(site.contact.fullAddress);

  useEffect(() => {
    if (readConsent()?.maps) setShow(true);
    const onChange = (e: Event) => setShow((s) => s || (e as CustomEvent<Consent>).detail.maps);
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, []);

  return (
    <div className="h-full min-h-[320px] overflow-hidden rounded-[14px] border border-line bg-blue-light">
      {show ? (
        <iframe
          title="Map showing our St. Augustine office"
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="size-full min-h-[320px] border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="flex size-full min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-teal/10 text-teal">
            <MapPin aria-hidden className="size-7" strokeWidth={1.6} />
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-body">
            The map is provided by Google, which may set cookies when it loads.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setShow(true)}
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              Show map
            </button>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${q}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border-[1.5px] border-navy px-5 text-sm font-semibold text-navy hover:border-teal hover:bg-teal hover:text-white"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
