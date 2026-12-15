import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

// Terms for use of the website only. They do not govern medical care, which is subject to
// professional standards, consent forms and Florida law.
// LEGAL REVIEW: have a Florida attorney review sections 9 (warranties), 10 (limitation of
// liability), 11 (indemnity) and 13 (governing law and disputes). No arbitration clause or
// class-action waiver is included; add one only on a lawyer's advice.

export const metadata: Metadata = {
  title: `Terms and Conditions | ${legal.tradeName}`,
  description: `The terms for using the ${legal.tradeName} website, ${legal.domain}, including our medical information disclaimer.`,
  alternates: { canonical: `${legal.links.terms}/` },
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "About these terms",
    body: (
      <p>
        These terms apply to your use of {legal.domain}, operated by {legal.entity}, doing business
        as {legal.tradeName}, {legal.address}. By using the website you agree to them. If you do not
        agree, please do not use the site. These terms cover the website only. Any care you receive
        from our providers is governed by the consent forms and policies you receive at our office
        and by applicable law.
      </p>
    ),
  },
  {
    id: "medical-disclaimer",
    title: "Not medical advice",
    body: (
      <>
        <p>
          The information on this website, including our condition, treatment and provider pages,
          is general education. It is not medical advice, a diagnosis or a treatment
          recommendation for you, and it is not a substitute for an examination by a qualified
          health-care provider. Treatments described may not be right for you, and results differ
          from person to person. We do not guarantee any outcome.
        </p>
        <p>
          Medical knowledge changes, and while we try to keep our pages accurate and current, we
          cannot promise that every page reflects the latest information. Some pages summarize
          material from the health organizations named as sources on those pages.
        </p>
        <p>
          Using this website, emailing us or sending an appointment request does not create a
          doctor-patient relationship. That relationship begins only when one of our providers
          agrees to see you.
        </p>
      </>
    ),
  },
  {
    id: "emergencies",
    title: "Emergencies",
    body: (
      <p>
        <strong>Do not use this website or email for urgent or emergency matters.</strong> Our forms
        and email are not monitored around the clock. If you think you have a medical emergency,
        call 911 or go to the nearest emergency room.
      </p>
    ),
  },
  {
    id: "appointments",
    title: "Appointment requests",
    body: (
      <ul>
        <li>
          Sending the form is a request, not a confirmed appointment. Our office will contact you to
          confirm a time, and availability is not guaranteed.
        </li>
        <li>
          Please give accurate contact details, and only send a request for someone else if you are
          allowed to act for them, such as a parent or guardian.
        </li>
        <li>
          Information about insurance on this site is general. Please call us to confirm your
          coverage before your visit.
        </li>
        <li>
          How we handle the information you send is explained in our{" "}
          <Link href={legal.links.privacy}>Privacy Policy</Link>.
        </li>
      </ul>
    ),
  },
  {
    id: "providers",
    title: "Provider information",
    body: (
      <p>
        Provider profiles describe training, credentials and memberships as reported to us. You can
        check any Florida health-care license on the Florida Department of Health&apos;s{" "}
        <a href="https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders" target="_blank" rel="noopener noreferrer">
          license verification site
        </a>
        . Services listed on this website may change, and not every provider offers every service.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using this website, you agree not to:</p>
        <ul>
          <li>break any law or use the site for fraud;</li>
          <li>send false information, or information about another person without their permission;</li>
          <li>send spam, advertising or automated or bulk submissions through our forms;</li>
          <li>
            try to gain unauthorized access to the site, its hosting or connected systems, or to
            disrupt them, including by uploading malicious code;
          </li>
          <li>copy large parts of the site by automated means, or use it to build a competing directory; or</li>
          <li>harass, threaten or impersonate anyone, including our staff.</li>
        </ul>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Content and trademarks",
    body: (
      <p>
        The text, design, logos, photos and other content on this site belong to us or are used with
        permission, and are protected by copyright and trademark law. You may view and print pages
        for your personal, non-commercial use. Any other use needs our written permission. Names and
        logos of other organizations mentioned on the site belong to their owners and do not mean
        those organizations endorse us.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-party links and services",
    body: (
      <p>
        The site links to and uses services from others, such as Google Maps and the websites of
        health organizations we cite. We do not control them and are not responsible for their
        content, availability or privacy practices.
      </p>
    ),
  },
  {
    id: "warranties",
    title: "No warranties",
    body: (
      <p className="caps">
        The website and its content are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;.
        To the fullest extent the law allows, we make no warranties of any kind, express or implied,
        about the website, including warranties of accuracy, completeness, availability, fitness for
        a particular purpose and non-infringement. We do not promise that the site will be
        uninterrupted, error-free or free of viruses.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p className="caps">
          To the fullest extent the law allows, we will not be liable for any indirect, incidental,
          special, consequential or punitive damages, or for lost data, arising from your use of, or
          inability to use, this website or its content.
        </p>
        <p>
          This section applies only to use of the website. It does not limit any responsibility we
          have for medical care, and it does not limit liability that cannot be limited by law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Your responsibility for misuse",
    body: (
      <p>
        If you misuse the website or break these terms, you agree to be responsible for the
        reasonable losses and costs, including attorneys&apos; fees, that we incur as a result, to
        the extent the law allows.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspending access",
    body: (
      <p>
        We may change, suspend or stop any part of the website, and may block access by anyone who
        breaks these terms, at any time and without notice.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    body: (
      <p>
        These terms are governed by the laws of the State of Florida and applicable federal law. If
        you have a concern about the website, please contact us first so we can try to resolve it
        informally. If we cannot, any lawsuit about the website or these terms must be brought in
        the state or federal courts serving St. Johns County, Florida, unless the law requires
        otherwise.
      </p>
    ),
  },
  {
    id: "accessibility",
    title: "Accessibility",
    body: (
      <p>
        We want everyone to be able to use this website. If you have trouble reading or using any
        part of it, call us at <a href={legal.phoneHref}>{legal.phone}</a> and we will help you get
        the information or request the appointment another way.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and general terms",
    body: (
      <p>
        We may update these terms by posting a new version here with a new &ldquo;Last
        updated&rdquo; date. If any part of these terms cannot be enforced, the rest still applies.
        These terms, together with our <Link href={legal.links.privacy}>Privacy Policy</Link> and{" "}
        <Link href={legal.links.cookies}>Cookie Policy</Link>, are the whole agreement about your
        use of the website.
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

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro={
        <p>
          Please read these terms before using our website. The most important points: the site
          gives general health information, not medical advice; it is not for emergencies; and an
          appointment request is not a confirmed appointment.
        </p>
      }
      sections={sections}
    />
  );
}
