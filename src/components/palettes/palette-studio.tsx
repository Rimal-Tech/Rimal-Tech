"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { fetchDesign } from "@/components/gallery/copy-code-button";
import { CopyButton } from "@/components/ui/copy-button";
import { FullDialog } from "@/components/ui/full-dialog";
import {
  designUrl,
  findDesign,
  type Mode,
  recolorable,
  thumbnail,
} from "@/lib/designs";
import {
  type Colors,
  designTokens,
  formats,
  type Palette,
  palettes,
} from "@/lib/palettes";
import { ModeSwitch } from "./mode-switch";
import { PaletteStrip } from "./palette-strip";

function rootRule(colors: Colors) {
  const tokens = Object.entries(designTokens(colors));
  return `:root { ${tokens.map(([name, value]) => `${name}: ${value};`).join(" ")} }`;
}

// The design with the palette written after its own colors.
function recolor(code: string, colors: Colors) {
  return code.replace("</head>", `<style>${rootRule(colors)}</style>\n</head>`);
}

// Lets this page change the colors of the design without loading it again.
const listener = `<style id="palette"></style><script>addEventListener("message", (event) => { document.getElementById("palette").textContent = event.data; });</script>`;

const row =
  "scroll-row flex gap-2 max-lg:-mx-3 max-lg:px-3 max-lg:py-1 lg:grid lg:gap-1";

export function PaletteStudio({
  palette,
  initialMode,
  onChange,
  onClose,
}: {
  palette: Palette;
  initialMode: Mode;
  onChange: (id: string) => void;
  onClose: () => void;
}) {
  const t = useTranslations("Palettes");
  const texts = useTranslations("Designs");
  const locale = useLocale();
  const frame = useRef<HTMLIFrameElement>(null);
  const aside = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [place, setPlace] = useState(0);
  const [loaded, setLoaded] = useState<{ url: string; code: string }>();
  const [failed, setFailed] = useState<string>();
  const [painted, setPainted] = useState<string>();

  const { section, id } = recolorable[place];
  const design = findDesign(section, id);
  const url = designUrl(section, id);
  const code = loaded?.url === url ? loaded.code : undefined;
  const colors = palette[mode];
  const page = useMemo(
    () => code?.replace("</head>", `${listener}</head>`),
    [code],
  );

  useEffect(() => {
    const request = new AbortController();
    fetchDesign(url, request.signal)
      .then((text) => setLoaded({ url, code: text }))
      .catch(() => !request.signal.aborted && setFailed(url));
    return () => request.abort();
  }, [url]);

  // The frame has no origin of its own to name, and colors are no secret.
  const paint = () =>
    frame.current?.contentWindow?.postMessage(rootRule(colors), "*");

  useEffect(() => {
    frame.current?.contentWindow?.postMessage(rootRule(colors), "*");
  }, [colors]);

  // Opened from a card far down the list, the chosen palette may be out of view.
  useEffect(() => {
    aside.current
      ?.querySelectorAll("[aria-pressed=true]")
      .forEach((element) =>
        element.scrollIntoView({ block: "nearest", inline: "center" }),
      );
  }, []);

  const choice = (active: boolean) =>
    `shrink-0 rounded-2xl border p-2 text-start transition-colors duration-300 ${active ? "border-sand bg-sand/15" : "border-transparent hover:bg-foreground/7"}`;

  return (
    <FullDialog
      label={t("studio", { name: palette.name[locale] })}
      onClose={onClose}
      bar={
        <>
          <div className="me-auto min-w-0">
            <h2 className="truncate leading-snug font-semibold">
              {palette.name[locale]}
            </h2>
            <p className="truncate text-sm text-muted">
              {t("on", { name: design?.name[locale] ?? "" })}
            </p>
          </div>
          <ModeSwitch value={mode} onChange={setMode} />
          <CopyButton
            look="outline"
            text={() => formats.css(palette)}
            label="CSS"
            className="max-sm:grow max-sm:px-3"
          />
          <CopyButton
            look="outline"
            text={() => formats.tailwind(palette)}
            label="Tailwind"
            className="max-sm:grow max-sm:px-3"
          />
          <CopyButton
            text={() =>
              (code === undefined
                ? fetchDesign(url)
                : Promise.resolve(code)
              ).then((text) => recolor(text, colors))
            }
            label={t("copyDesign")}
            className="max-sm:grow max-sm:px-3"
          />
        </>
      }
    >
      <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
        <aside
          ref={aside}
          className="flex shrink-0 flex-col gap-2 overflow-x-hidden border-line p-3 max-lg:border-t lg:min-h-0 lg:w-88 lg:gap-4 lg:border-e lg:p-4 lg:pb-0"
        >
          <section>
            <h3 className="mb-2 px-1 text-sm text-muted">{t("design")}</h3>
            <div className={`${row} lg:grid-cols-5`}>
              {recolorable.map((item, index) => {
                const picture = findDesign(item.section, item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={index === place}
                    onClick={() => setPlace(index)}
                    className={`${choice(index === place)} w-32 lg:w-auto lg:p-1`}
                    title={picture && texts(`styles.${picture.style}`)}
                  >
                    <Image
                      {...thumbnail(item.section, item.id)}
                      alt=""
                      unoptimized
                      className="aspect-[16/10] w-full rounded-lg object-cover object-top max-lg:h-14 lg:aspect-square"
                    />
                    <span className="mt-1.5 block truncate text-sm lg:sr-only">
                      {picture && texts(`styles.${picture.style}`)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
          <section className="flex min-h-0 flex-col">
            <h3 className="mb-2 px-1 text-sm text-muted max-lg:sr-only">
              {t("title")}
            </h3>
            <div className={`${row} lg:overflow-y-auto lg:pb-4`}>
              {palettes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item === palette}
                  onClick={() => onChange(item.id)}
                  className={`${choice(item === palette)} flex w-32 flex-col gap-1.5 lg:w-auto lg:flex-row lg:items-center lg:gap-3`}
                >
                  <PaletteStrip
                    colors={item[mode]}
                    className="h-7 w-full shrink-0 rounded-lg lg:w-28"
                  />
                  <span className="truncate text-sm">{item.name[locale]}</span>
                </button>
              ))}
            </div>
          </section>
        </aside>
        <div
          style={{ background: colors.background }}
          className="relative min-h-0 flex-1 transition-colors duration-500"
        >
          {failed === url && (
            <p
              style={{ color: colors.text }}
              className="absolute inset-0 grid place-items-center p-6 text-center"
            >
              {texts("codeFailed")}
            </p>
          )}
          {page && (
            <iframe
              key={url}
              ref={frame}
              srcDoc={page}
              title={t("studio", { name: palette.name[locale] })}
              sandbox="allow-scripts allow-forms"
              onLoad={() => {
                paint();
                setPainted(url);
              }}
              className={`size-full border-0 transition-opacity duration-300 ${painted === url ? "" : "opacity-0"}`}
            />
          )}
        </div>
      </div>
    </FullDialog>
  );
}
