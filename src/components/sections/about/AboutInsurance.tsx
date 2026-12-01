import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { aboutPage } from "@/content/about";
import { site } from "@/content/site";

export default function AboutInsurance() {
  const { insurance } = aboutPage;
  const { phone, phoneHref } = site.contact;
  return (
    <section className="bg-[linear-gradient(180deg,var(--color-cyan-pale)_0%,var(--color-blue-light)_100%)] py-16 lg:py-24">
      <div className="container-site mx-auto max-w-3xl text-center">
        <SectionLabel>{insurance.label}</SectionLabel>
        <h2 className="mt-6 text-[30px] leading-[1.15] font-bold tracking-[-0.015em] sm:text-4xl">
          {insurance.title}
        </h2>
        <p className="mt-4 text-lg text-muted">{insurance.text}</p>
        <div className="mt-8">
          <Button href={phoneHref} variant="navy">
            Call {phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
