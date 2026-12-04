import { BookOpen, CalendarDays, CircleCheck, Phone, TriangleAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Service } from "@/content/services";
import { site } from "@/content/site";
import RichText from "./RichText";
import ServiceCallout from "./ServiceCallout";
import ServiceRiskFactors from "./ServiceRiskFactors";
import ServiceTiles from "./ServiceTiles";

// "Overview" tab: all article sections
export default function ServiceArticle({ service: s }: { service: Service }) {
  return (
    <article id="overview" className="scroll-mt-44">
      {s.sections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className="scroll-mt-44 border-b border-line py-10 first:pt-0 last-of-type:border-0 last-of-type:pb-0 lg:py-12 lg:first:pt-0"
        >
          <h2 className="text-[26px] leading-tight font-bold tracking-[-0.015em] lg:text-[32px]">
            {sec.title}
          </h2>

          {sec.paragraphs && (
            <div className="mt-5 space-y-5 text-base leading-[1.8] text-body md:text-[17px]">
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          )}

          {sec.alert && (
            <div role="note" className="mt-6 flex gap-4 rounded-[12px] border-l-4 border-red-600 bg-red-50 px-6 py-5">
              <TriangleAlert aria-hidden className="mt-0.5 size-6 shrink-0 text-red-600" />
              <div className="space-y-3 text-base leading-[1.7] font-medium text-red-950 md:text-[17px]">
                {sec.alert.map((a) => (
                  <p key={a.slice(0, 40)}>
                    <RichText text={a} />
                  </p>
                ))}
              </div>
            </div>
          )}

          {sec.intro && (
            <p className="mt-5 text-base leading-[1.8] text-body md:text-[17px]">{sec.intro}</p>
          )}
          {sec.bullets && (
            <ul className="mt-5 space-y-3">
              {sec.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-base leading-[1.7] text-body md:text-[17px]">
                  <CircleCheck aria-hidden className="mt-1 size-5 shrink-0 text-teal" />
                  {b}
                </li>
              ))}
            </ul>
          )}
          {sec.subsections && (
            <div className={sec.subsectionGrid ? "mt-6 grid gap-4 sm:grid-cols-2" : "mt-6 space-y-4"}>
              {sec.subsections.map((sub) => (
                <div key={sub.title} className="rounded-[12px] border border-line bg-cyan-pale px-6 py-5">
                  <h3 className="font-heading text-lg font-bold text-navy">{sub.title}</h3>
                  <p className="mt-2 text-base leading-[1.75] text-body md:text-[17px]">
                    <RichText text={sub.text} />
                  </p>
                  {sub.source && (
                    <p className="mt-3 flex items-center gap-2 text-[13px] text-muted">
                      <BookOpen aria-hidden className="size-4" />
                      Source:{" "}
                      <a href={sub.source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teal">
                        {sub.source.label}
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
          {sec.afterBullets && (
            <div className="mt-5 space-y-5 text-base leading-[1.8] text-body md:text-[17px]">
              {sec.afterBullets.map((p) => (
                <p key={p.slice(0, 40)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          )}
          {sec.tiles && <ServiceTiles tiles={sec.tiles} />}
          {sec.factors && <ServiceRiskFactors factors={sec.factors} />}

          {sec.callout && <ServiceCallout text={sec.callout} />}

          {sec.cta && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={site.cta.href}>
                <CalendarDays aria-hidden className="size-[18px]" strokeWidth={1.75} />
                {site.cta.label}
              </Button>
              <Button href={site.contact.phoneHref} variant="outline">
                <Phone aria-hidden className="size-[18px]" strokeWidth={1.75} />
                Call {site.contact.phone}
              </Button>
            </div>
          )}

          {sec.sources && (
            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
              <BookOpen aria-hidden className="size-4" />
              Sources:
              {sec.sources.map((src, i) => (
                <span key={src.href}>
                  <a href={src.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teal">
                    {src.label}
                  </a>
                  {i < sec.sources!.length - 1 && ","}
                </span>
              ))}
            </p>
          )}
        </section>
      ))}

      {s.citation && (
        <p className="mt-6 flex items-center gap-2 text-[13px] text-muted">
          <BookOpen aria-hidden className="size-4" />
          Source: {s.citation}
        </p>
      )}
    </article>
  );
}
