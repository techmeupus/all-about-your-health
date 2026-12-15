import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { legal } from "@/content/legal";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

// Shared layout for the Privacy Policy, Terms and Conditions and Cookie Policy pages:
// breadcrumb hero, "Last updated" date, a contents list and numbered sections.
export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <main>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-blue-light)_0%,var(--color-cyan-pale)_100%)]">
        <div aria-hidden className="absolute -top-24 -right-24 size-[420px] rounded-full bg-teal/[0.06]" />
        <div className="relative container-site py-10 lg:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-[13px] text-muted">
              <li>
                <Link href="/" className="hover:text-teal">Home</Link>
              </li>
              <ChevronRight aria-hidden className="size-3.5" />
              <li aria-current="page" className="font-medium text-navy">{title}</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-4xl lg:text-[44px]">
            {title}
          </h1>
          <p className="mt-4 text-sm text-muted">Last updated: {legal.updated}</p>
        </div>
      </section>

      <div className="container-site grid gap-10 py-12 lg:grid-cols-[260px_1fr] lg:gap-14 lg:py-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="eyebrow text-teal">On this page</h2>
          <ol className="mt-4 space-y-2 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-body hover:text-teal">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="legal-prose max-w-3xl">
          <div className="lead">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2>
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
