"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/content/site";

const field =
  "h-12 w-full rounded-[10px] border border-line bg-cyan-pale px-4 text-[15px] text-navy placeholder:text-muted focus:border-teal focus:bg-white focus:outline-2 focus:outline-teal/30";

type Status = "idle" | "sending" | "saved" | "emailed" | "error";

// There is no server on the static host, so submissions are posted to a Google Apps
// Script web app that adds them to a Google Sheet (see google-apps-script/Code.gs).
// Until site.formEndpoint is set, submitting opens the visitor's email app instead.
// `plain` drops the card styling, for use inside the popup.
export default function AppointmentForm({ plain = false }: { plain?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);

    if (!site.formEndpoint) {
      const body = [
        `Name: ${d.get("name")}`,
        `Email: ${d.get("email")}`,
        `Phone: ${d.get("phone")}`,
        "",
        `${d.get("message") ?? ""}`,
      ].join("\n");
      const subject = "Appointment request";
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("emailed");
      return;
    }

    setStatus("sending");
    try {
      // A URL-encoded body with no custom headers avoids a CORS preflight,
      // which Apps Script web apps don't answer.
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: new URLSearchParams(d as unknown as Record<string, string>),
        signal: AbortSignal.timeout(20000),
      });
      const result: { ok?: boolean } = await res.json();
      if (!result.ok) throw new Error("Submission rejected");
      form.reset();
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  const phoneLink = (
    <a href={site.contact.phoneHref} className="font-semibold text-teal">{site.contact.phone}</a>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={
        plain
          ? ""
          : "rounded-[14px] border border-line bg-white p-6 shadow-[0_14px_40px_-24px_rgb(11_59_112/0.35)] sm:p-8"
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block">
            <span className="sr-only">Name</span>
            <input name="name" required autoComplete="name" placeholder="Name" className={field} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Phone number</span>
              <input name="phone" type="tel" required autoComplete="tel" placeholder="Phone Number" className={field} />
            </label>
          </div>
        </div>
        <label className="block">
          <span className="sr-only">Your message</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Your Message"
            className={`${field} h-full min-h-32 resize-y py-3`}
          />
        </label>
      </div>

      {/* Spam trap: hidden from people, filled in by bots. */}
      <input name="hp_field" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <input type="hidden" name="source" value={plain ? "Popup" : "Contact page"} />

      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] bg-teal px-8 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgb(0_156_154/0.55)] transition-colors hover:bg-teal-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:cursor-wait disabled:opacity-60"
        >
          <Send aria-hidden className="size-4" />
          {status === "sending" ? "Sending…" : "Send appointment request"}
        </button>
        <p role="status" className="text-center text-sm text-body empty:-mt-3">
          {status === "saved" && <>Thank you. Your request has been sent and our office will contact you.</>}
          {status === "emailed" && (
            <>Your email app should open with your request. If it doesn&apos;t, call us at {phoneLink}.</>
          )}
          {status === "error" && (
            <>We couldn&apos;t send your request. Please try again or call us at {phoneLink}.</>
          )}
        </p>
      </div>
    </form>
  );
}
