"use client";

import { openCookieSettings } from "@/lib/consent";

// Footer link that reopens the cookie panel, so visitors can change or withdraw consent.
export default function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
