"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import AppointmentForm from "@/components/sections/contact/AppointmentForm";
import { APPOINTMENT_HREF } from "@/content/site";

// Every "Request an Appointment" link points at APPOINTMENT_HREF (the contact page form).
// This catches clicks on those links and opens the same form in a popup instead; without
// JavaScript the link still falls back to the contact page.
export default function AppointmentModal() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      // Next adds a trailing slash (/contact/#appointment), so compare normalized.
      const norm = (h: string | null) => (h ?? "").replace(/\/(?=#|$)/, "");
      if (!a || norm(a.getAttribute("href")) !== norm(APPOINTMENT_HREF)) return;
      e.preventDefault();
      e.stopPropagation();
      setOpen(true);
    }
    // Capture phase so we run before Next's Link handler navigates.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="appointment-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) closes it.
        if (e.target === ref.current) setOpen(false);
      }}
      className="m-auto max-h-[92vh] w-[min(94vw,760px)] overflow-y-auto rounded-[16px] bg-white p-0 shadow-2xl backdrop:bg-navy-deep/60 backdrop:backdrop-blur-[2px]"
    >
      {open && (
        <div className="relative p-5 sm:p-8">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full text-navy transition-colors hover:bg-blue-light focus-visible:outline-2 focus-visible:outline-teal"
          >
            <X aria-hidden className="size-5" />
          </button>
          <h2 id="appointment-title" className="pr-10 text-2xl leading-tight font-bold tracking-[-0.015em] sm:text-3xl">
            Request an appointment
          </h2>
          <div className="mt-6">
            <AppointmentForm plain />
          </div>
        </div>
      )}
    </dialog>
  );
}
