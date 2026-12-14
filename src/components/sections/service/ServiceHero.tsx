import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { specialties } from "@/content/home";
import type { Service } from "@/content/services";
import { site } from "@/content/site";

// Banner header. Uses service.heroImage when set, otherwise a navy gradient.
export default function ServiceHero({ service: s }: { service: Service }) {
  // Hidden on a specialty's own overview page (e.g. /services/podiatry) to avoid "Podiatry › Podiatry"
  const specialty = specialties.items.find((x) => x.name === s.specialty && x.name !== s.name);

  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(120%_120%_at_85%_0%,#0e5a8a_0%,var(--color-navy)_45%,var(--color-navy-deep)_100%)]">
      {s.heroImage ? (
        <>
          <Image src={s.heroImage} alt={s.heroImageAlt ?? ""} fill priority sizes="100vw" className="-z-20 object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(6_44_82/0.92)_0%,rgb(6_44_82/0.7)_45%,rgb(6_44_82/0.15)_100%)]"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:18px_18px]"
          />
          <div aria-hidden className="absolute -right-20 -bottom-32 -z-10 size-[420px] rounded-full bg-teal-bright/20 blur-3xl" />
        </>
      )}

      <div className="container-site flex min-h-[420px] flex-col justify-center py-16 sm:min-h-[460px] lg:min-h-[540px] lg:py-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/60">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            <ChevronRight aria-hidden className="size-3.5" />
            <li>
              <Link href="/services" className="hover:text-white">Services</Link>
            </li>
            {specialty && (
              <>
                <ChevronRight aria-hidden className="size-3.5" />
                <li>
                  <Link href={`/services#${specialty.slug}`} className="hover:text-white">
                    {specialty.name}
                  </Link>
                </li>
              </>
            )}
            <ChevronRight aria-hidden className="size-3.5" />
            <li aria-current="page" className="font-medium text-white">{s.name}</li>
          </ol>
        </nav>

        <h1 className="mt-8 text-[40px] leading-[1.05] font-extrabold tracking-[-0.02em] text-white sm:text-5xl lg:text-[60px]">
          {s.heading ?? s.name}
        </h1>
        <p className="mt-3 font-heading text-lg font-semibold text-teal-bright lg:text-xl">
          {specialty && (
            <>
              {s.specialty} <span className="text-white/40">·</span>{" "}
            </>
          )}
          <span className="text-white/85">{s.tagline}</span>
        </p>

        {s.intro && (
          <>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-[1.75] text-white/85 md:text-[17px]">
              {[s.intro].flat().map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={site.cta.href}>
                <CalendarDays aria-hidden className="size-[18px]" strokeWidth={1.75} />
                {site.cta.label}
              </Button>
              <a
                href={site.contact.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-3 rounded-[10px] border-[1.5px] border-white/70 px-6 text-sm font-semibold text-white transition-colors hover:border-teal-bright hover:bg-teal-bright"
              >
                <Phone aria-hidden className="size-[18px]" strokeWidth={1.75} />
                Call {site.contact.phone}
              </a>
            </div>
          </>
        )}

        <ul className="mt-8 flex flex-wrap gap-3 empty:hidden">
          {s.facts.map((f) => (
            <li
              key={f.label}
              className="rounded-[10px] bg-white/10 px-4 py-2.5 ring-1 ring-white/15 backdrop-blur-sm"
            >
              <span className="block text-[11px] font-medium tracking-[0.12em] text-white/60 uppercase">
                {f.label}
              </span>
              <span className="text-sm font-semibold text-white">{f.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
