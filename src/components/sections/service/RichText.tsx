import Link from "next/link";

// Renders [label](href) inside content strings as links. Internal paths ("/...") use next/link.
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        const [, label, href] = m;
        const cls = "font-semibold text-teal underline underline-offset-2 hover:text-teal-bright";
        return href.startsWith("/") ? (
          <Link key={i} href={href} className={cls}>
            {label}
          </Link>
        ) : (
          <a key={i} href={href} className={cls}>
            {label}
          </a>
        );
      })}
    </>
  );
}
