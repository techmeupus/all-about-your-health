import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronRight, Newspaper, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Blogs | ${site.name}`,
  description: `Health tips and news from ${site.name} in St. Augustine, FL. Coming soon.`,
};

// Placeholder until blog posts are added
export default function BlogsPage() {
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
              <li aria-current="page" className="font-medium text-navy">Blogs</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-4xl lg:text-[44px]">
            Blogs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-body">
            Health tips, care guides and news from our team.
          </p>
        </div>
      </section>

      <section className="container-site py-16 lg:py-24">
        <div className="mx-auto max-w-2xl rounded-[14px] border border-line bg-cyan-pale p-8 text-center sm:p-12">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-teal/10 text-teal">
            <Newspaper aria-hidden className="size-7" strokeWidth={1.6} />
          </span>
          <span className="mt-5 inline-block rounded-full bg-teal/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-teal uppercase">
            Coming soon
          </span>
          <h2 className="mt-5 text-3xl font-bold lg:text-4xl">Our blog is on its way</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-body">
            We&apos;re preparing articles to help you understand your health and get the most from
            your care. In the meantime, explore our services or reach out to our team with any
            questions.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={site.cta.href}>
              <CalendarDays aria-hidden className="size-[18px]" strokeWidth={1.75} />
              {site.cta.label}
            </Button>
            <Button href={site.contact.phoneHref} variant="outline">
              <Phone aria-hidden className="size-[18px]" strokeWidth={1.75} />
              {site.contact.phone}
            </Button>
          </div>

          <Link
            href="/services"
            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-bright"
          >
            Explore our services
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
