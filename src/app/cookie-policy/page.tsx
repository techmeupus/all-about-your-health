import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import { legal } from "@/content/legal";
import { CONSENT_KEY } from "@/lib/consent";

// Lists every cookie and similar technology found on the site in the December 2026 audit.
// If a tag is added to Google Tag Manager (GTM-PJPDX4HT) or a new embed or widget is added,
// update this table AND the categories in components/consent/ConsentManager.tsx.

export const metadata: Metadata = {
  title: `Cookie Policy | ${legal.tradeName}`,
  description: `The cookies and similar technologies used on ${legal.domain}, and how to control them.`,
  alternates: { canonical: `${legal.links.cookies}/` },
};

const settingsLink = <CookieSettingsButton className="font-semibold text-teal underline underline-offset-2" />;

const sections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "What cookies are",
    body: (
      <p>
        Cookies are small text files a website stores in your browser. Similar technologies, such as
        your browser&apos;s local storage and scripts that send data to an analytics service, work
        in a similar way. This policy uses &ldquo;cookies&rdquo; for all of them.
      </p>
    ),
  },
  {
    id: "what-we-use",
    title: "What we use",
    body: (
      <>
        <p>
          We use one strictly necessary item and two optional tools. Optional tools stay off until
          you allow them. We do not use advertising, retargeting or social media pixels, session
          recording, or live chat.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Provider</th>
                <th scope="col">Purpose</th>
                <th scope="col">How long</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="rowgroup" colSpan={4}>Strictly necessary (always on)</th>
              </tr>
              <tr>
                <td>{CONSENT_KEY} (local storage, not a cookie)</td>
                <td>{legal.tradeName}</td>
                <td>Remembers your cookie choice. Stays in your browser and is never sent to us.</td>
                <td>Until you change your choice or clear your browser storage</td>
              </tr>
              <tr>
                <th scope="rowgroup" colSpan={4}>Analytics (optional, off until you allow it)</th>
              </tr>
              <tr>
                <td>Google Tag Manager script</td>
                <td>Google LLC</td>
                <td>Loads Google Analytics. Sets no cookies of its own.</td>
                <td>Not applicable</td>
              </tr>
              <tr>
                <td>_ga</td>
                <td>Google LLC (Google Analytics)</td>
                <td>Tells visits from the same browser apart so visits can be counted.</td>
                <td>2 years</td>
              </tr>
              <tr>
                <td>_ga_S6N3YJR9MT</td>
                <td>Google LLC (Google Analytics)</td>
                <td>Keeps track of the current visit for our Google Analytics property.</td>
                <td>2 years</td>
              </tr>
              <tr>
                <th scope="rowgroup" colSpan={4}>Embedded maps (optional, off until you allow it or click &ldquo;Show map&rdquo;)</th>
              </tr>
              <tr>
                <td>Google Maps cookies (for example NID)</td>
                <td>Google LLC</td>
                <td>
                  Set by Google when the map on our Contact page loads, under Google&apos;s own
                  privacy policy.
                </td>
                <td>Set by Google</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Google Analytics receives the pages you view and the other details described in our{" "}
          <Link href={legal.links.privacy}>Privacy Policy</Link>. It does not receive what you type
          into our forms. You can read how Google uses this information at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "how-consent-works",
    title: "How your choice is applied",
    body: (
      <ul>
        <li>
          Until you choose, Google Tag Manager and Google Analytics are not loaded at all, and the
          Google map is replaced by a &ldquo;Show map&rdquo; button.
        </li>
        <li>
          If you allow analytics, we load Google Tag Manager with Google Consent Mode set so that
          only analytics storage is allowed; advertising storage stays denied.
        </li>
        <li>
          If you later turn analytics off, we stop loading it, delete the Google Analytics cookies
          from our domain and reload the page.
        </li>
        <li>
          If your browser sends a Global Privacy Control signal and you haven&apos;t made a choice,
          we treat it as &ldquo;Reject non-essential&rdquo;.
        </li>
      </ul>
    ),
  },
  {
    id: "your-controls",
    title: "How to change your choice",
    body: (
      <>
        <ul>
          <li>Use {settingsLink} at the bottom of every page to allow or withdraw each category.</li>
          <li>
            Delete cookies and site data in your browser settings. You will be asked again on your
            next visit.
          </li>
          <li>
            Install Google&apos;s{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out browser add-on
            </a>{" "}
            to opt out of Google Analytics on every website.
          </li>
        </ul>
        <p>Rejecting optional cookies does not affect your ability to use the site or request an appointment.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we add or change the tools we use, we will update this page and ask for your choice
        again where needed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about cookies: call <a href={legal.phoneHref}>{legal.phone}</a> or email{" "}
        <a href={`mailto:${legal.email}`}>{legal.email}</a>.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro={
        <p>
          This policy lists the cookies and similar technologies on {legal.domain}, run by{" "}
          {legal.entity}, doing business as {legal.tradeName}, and explains how to control them.
        </p>
      }
      sections={sections}
    />
  );
}
