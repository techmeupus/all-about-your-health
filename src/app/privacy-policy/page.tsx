import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import { legal } from "@/content/legal";

// Written for this site's actual data flows (Dec 2026):
//   appointment form (contact page + popup) -> Google Apps Script -> Google Sheet + email to
//   the front desk; Google Tag Manager / Google Analytics 4 only after opt-in; Google Maps
//   embed only after opt-in or a click; hosting on Hostinger; no accounts, payments, chat,
//   ad pixels or session recording. Update this page if any of that changes.
// LEGAL REVIEW: have a Florida health-care attorney confirm sections 5 (HIPAA relationship),
// 7 (retention), 9 (rights) and 10 (children) before relying on them.

export const metadata: Metadata = {
  title: `Privacy Policy | ${legal.tradeName}`,
  description: `How ${legal.tradeName} in St. Augustine, FL collects, uses and protects information on ${legal.domain}.`,
  alternates: { canonical: `${legal.links.privacy}/` },
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This website, {legal.domain}, is operated by {legal.entity}, doing business as{" "}
          {legal.tradeName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a medical practice located at{" "}
          {legal.address}. You can reach us at {legal.phone} or{" "}
          <a href={`mailto:${legal.email}`}>{legal.email}</a>.
        </p>
        <p>
          This policy covers information collected through this website. It does not replace our{" "}
          <strong>Notice of Privacy Practices</strong>, which explains how we use and protect the
          medical information of our patients under the Health Insurance Portability and
          Accountability Act (HIPAA). You can ask for a copy of that notice at our office or by
          calling us.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Appointment requests.</strong> Our appointment form (on the Contact page and in
            the &ldquo;Request an Appointment&rdquo; pop-up) asks for your name, email address and
            phone number, plus an optional message. We also record which form you used, that you
            ticked the consent box, the version of the consent wording, and when you sent the
            request.
          </li>
          <li>
            <strong>Emails and calls.</strong> If you email or call us using the links on this site,
            we receive what you choose to tell us. Your own phone or email service handles that
            message.
          </li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>Server logs.</strong> Like any website, our hosting provider receives technical
            information when your browser requests a page: your IP address, browser type, the page
            requested, the referring page and the time. It is used to deliver and secure the site.
          </li>
          <li>
            <strong>Your cookie choice.</strong> We save your cookie choice in your browser&apos;s
            storage so we don&apos;t ask on every page.
          </li>
        </ul>
        <h3>Information collected only with your permission</h3>
        <ul>
          <li>
            <strong>Google Analytics.</strong> If you allow analytics, Google Analytics (loaded
            through Google Tag Manager) records the pages you view, how you arrived at the site,
            your device and browser type, your approximate location based on your IP address, and
            actions such as scrolling, clicking a link to another site, downloading our brochure,
            and starting or sending a form. It does not receive what you type into our forms.
          </li>
          <li>
            <strong>Google Maps.</strong> If you allow embedded maps, or click &ldquo;Show
            map&rdquo; on the Contact page, your browser loads the map from Google, which receives
            your IP address and may set its own cookies.
          </li>
        </ul>
        <p>
          This website has no user accounts, patient portal, online payments, live chat, advertising
          pixels or session-recording tools.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use information",
    body: (
      <ul>
        <li>To respond to your appointment request, schedule your visit and contact you about it.</li>
        <li>To answer questions you send us.</li>
        <li>To run, protect and fix the website, including filtering spam submissions.</li>
        <li>If you allow analytics, to understand how the website is used so we can improve it.</li>
        <li>To meet legal, regulatory and professional obligations, and to protect our rights.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    body: (
      <>
        <p>
          <strong>We do not sell your information</strong>, and we do not share it for targeted or
          cross-context behavioral advertising. We do not use appointment requests for marketing.
          We share information only as follows:
        </p>
        <ul>
          <li>
            <strong>Service providers who run our website and systems for us:</strong> Google
            (Google Apps Script and Google Sheets store appointment requests and send the email
            notice to our front desk; Google Tag Manager and Google Analytics if you allow them;
            Google Maps if you load it), our website hosting provider, and our business email
            provider. They may use the information only to provide their services to us.
          </li>
          <li>
            <strong>Legal reasons:</strong> when required by law, court order or a government
            authority, or to protect the safety, rights or property of patients, the public or our
            practice.
          </li>
          <li>
            <strong>Business changes:</strong> if our practice is merged, sold or transferred, as
            part of that transaction, subject to this policy and applicable law.
          </li>
          <li>
            <strong>With your permission</strong>, in any other case.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "health-information",
    title: "Health information",
    body: (
      <>
        <p>
          Our appointment form is meant for contact details and scheduling only. Please do not use
          it, or regular email, to send detailed medical history, test results, insurance or
          payment numbers, or other sensitive details. We will discuss your care by phone or at your
          visit.
        </p>
        <p>
          We treat appointment requests as confidential. Once you become a patient, your medical
          information is handled as described in our Notice of Privacy Practices and as required by
          HIPAA and Florida law.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and tracking",
    body: (
      <>
        <p>
          Optional cookies and tools (Google Analytics and Google Maps) stay off until you allow
          them in our cookie banner. You can change your choice at any time with{" "}
          <CookieSettingsButton className="font-semibold text-teal underline underline-offset-2" />{" "}
          at the bottom of every page. If your browser sends a{" "}
          <strong>Global Privacy Control</strong> signal, we treat it as a choice to reject optional
          cookies. Our website does not respond to &ldquo;Do Not Track&rdquo; browser signals,
          because there is no agreed standard for them, but optional tracking is off by default.
          Details are in our <Link href={legal.links.cookies}>Cookie Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: (
      <ul>
        <li>
          <strong>Appointment requests</strong> are kept for as long as we need them to respond
          and schedule, and for as long as our record-keeping and legal obligations require. If you
          become a patient, information you gave us may become part of your medical record, which
          we keep for the periods Florida law requires.
        </li>
        <li>
          <strong>Google Analytics</strong> data is kept for no longer than 14 months, the longest
          period Google Analytics allows for standard properties.
        </li>
        <li>
          <strong>Server logs</strong> are kept by our hosting provider for a limited period for
          security and operations.
        </li>
        <li>
          <strong>Your cookie choice</strong> stays in your browser until you change it or clear
          your browser&apos;s storage, or until we change our cookie categories and ask again.
        </li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "How we protect information",
    body: (
      <p>
        The website is served over an encrypted (HTTPS) connection, and access to appointment
        requests is limited to people who need it to respond. No website, email or storage system
        is completely secure, so we cannot guarantee the security of information sent over the
        internet. If you prefer, call us at <a href={legal.phoneHref}>{legal.phone}</a> instead of
        using the form.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    body: (
      <>
        <p>Whatever state you live in, you can ask us to:</p>
        <ul>
          <li>tell you what information we hold from your website appointment requests;</li>
          <li>correct it;</li>
          <li>
            delete it, unless we must keep it, for example because it has become part of a medical
            record or we need it to meet a legal obligation; or
          </li>
          <li>stop contacting you about a request.</li>
        </ul>
        <p>
          To make a request, call us at <a href={legal.phoneHref}>{legal.phone}</a> or email{" "}
          <a href={`mailto:${legal.email}`}>{legal.email}</a>. We will ask you to confirm details
          so we can verify your identity before acting. Some state privacy laws give residents of
          those states specific rights; we will honor requests as those laws require where they
          apply to us.
        </p>
        <p>
          Patients have additional rights over their medical records under HIPAA, including the
          right to see and get a copy of them. These are described in our Notice of Privacy
          Practices.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        We care for patients of all ages, but this website is meant for adults. We do not knowingly
        collect information online directly from children under 13. A parent or guardian should
        request appointments for a child. If you think a child has sent us information through this
        site, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        Our pages link to other websites, such as Google Maps and the health organizations we cite
        as sources. Their own privacy policies apply when you visit them, and we are not
        responsible for their practices.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy when our website or practices change. We will post the new
        version here and change the &ldquo;Last updated&rdquo; date above.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        {legal.entity}, doing business as {legal.tradeName}
        <br />
        {legal.address}
        <br />
        Phone: <a href={legal.phoneHref}>{legal.phone}</a>
        <br />
        Email: <a href={`mailto:${legal.email}`}>{legal.email}</a>
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what information we collect through this website, how we use and
          share it, and the choices you have. We keep it short and specific to what this site
          actually does.
        </p>
      }
      sections={sections}
    />
  );
}
