import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/ui/logo";
import { gallerySections, technologies } from "@/lib/site";

function Row({
  items,
  duration,
  reverse = false,
  className = "",
}: {
  items: readonly string[];
  duration: string;
  reverse?: boolean;
  className?: string;
}) {
  const half = [...items, ...items];

  return (
    <div
      className="marquee"
      style={
        {
          "--duration": duration,
          animationDirection: reverse ? "reverse" : "normal",
        } as React.CSSProperties
      }
    >
      {/* Two equal halves make the loop seamless. */}
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
          {half.map((item, index) => (
            <li
              key={index}
              aria-hidden={index >= items.length}
              className={`flex items-center whitespace-nowrap ${className}`}
            >
              {item}
              <LogoMark className="mx-8 h-[0.6em] opacity-60" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Marquee() {
  const t = useTranslations("Marquee");
  const gallery = useTranslations("Gallery.sections");

  return (
    <section
      aria-label={t("label")}
      className="space-y-5 overflow-hidden border-y border-line py-9 mask-[linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      <Row
        items={technologies}
        duration="60s"
        className="text-3xl font-semibold md:text-5xl"
      />
      <Row
        items={gallerySections.map((section) => gallery(`${section}.title`))}
        duration="70s"
        reverse
        className="text-xl text-muted md:text-2xl"
      />
    </section>
  );
}
