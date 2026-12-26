"use client";

import {
  ChevronLeft,
  ChevronRight,
  Code,
  ExternalLink,
  Eye,
  type LucideIcon,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { CodeBlock } from "@/components/previews/code-block";
import { FullDialog } from "@/components/ui/full-dialog";
import { type Design, designUrl } from "@/lib/designs";
import type { DesignSection } from "@/lib/site";
import { CopyCodeButton, fetchDesign } from "./copy-code-button";

const devices = {
  desktop: { icon: Monitor, width: "100%" },
  tablet: { icon: Tablet, width: "820px" },
  phone: { icon: Smartphone, width: "390px" },
} satisfies Record<string, { icon: LucideIcon; width: string }>;
type Device = keyof typeof devices;

const views = { preview: Eye, code: Code };
type View = keyof typeof views;

const round =
  "grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 hover:bg-foreground/10";

function Switch<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
}: {
  label: string;
  options: { value: T; label: string; icon: LucideIcon }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`rounded-full border border-line p-0.5 ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          aria-label={option.label}
          title={option.label}
          onClick={() => onChange(option.value)}
          className={`grid h-10 w-11 place-items-center rounded-full transition-colors duration-300 ${option.value === value ? "bg-sand text-ink" : "text-muted hover:text-foreground"}`}
        >
          <option.icon className="size-[1.15rem]" />
        </button>
      ))}
    </div>
  );
}

function SourceCode({ url }: { url: string }) {
  const t = useTranslations("Designs");
  const [code, setCode] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    fetchDesign(url, request.signal)
      .then(setCode)
      .catch(() => !request.signal.aborted && setFailed(true));
    return () => request.abort();
  }, [url]);

  return (
    <div className="mx-auto max-w-5xl p-6 md:p-10">
      {failed && <p className="text-center text-muted">{t("codeFailed")}</p>}
      {code && <CodeBlock code={code} />}
    </div>
  );
}

// A design at its real size, working, on the whole screen.
export function DesignViewer({
  section,
  designs,
  id,
  onChange,
  onClose,
}: {
  section: DesignSection;
  designs: Design[];
  id: string;
  onChange: (id: string) => void;
  onClose: () => void;
}) {
  const t = useTranslations("Designs");
  const locale = useLocale();
  const [device, setDevice] = useState<Device>("desktop");
  const [view, setView] = useState<View>("preview");

  const index = designs.findIndex((design) => design.id === id);
  const design = designs[index];
  const neighbour = (step: number) =>
    designs[(index + step + designs.length) % designs.length];
  const url = designUrl(section, id);

  return (
    <FullDialog
      label={t("viewer", { name: design.name[locale] })}
      onClose={onClose}
      bar={
        <>
          <div className="me-auto min-w-0">
            <h2 className="truncate leading-snug font-semibold">
              <bdi>{t(`styles.${design.style}`)}</bdi>
            </h2>
            <p className="truncate text-sm text-muted">
              <bdi>{design.name[locale]}</bdi>
            </p>
          </div>

          {designs.length > 1 && (
            <div className="flex">
              {[
                { step: -1, label: t("actions.previous"), Icon: ChevronLeft },
                { step: 1, label: t("actions.next"), Icon: ChevronRight },
              ].map(({ step, label, Icon }) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => onChange(neighbour(step).id)}
                  aria-label={label}
                  title={label}
                  className={round}
                >
                  <Icon className="size-5 rtl:-scale-x-100" />
                </button>
              ))}
            </div>
          )}
          {view === "preview" && (
            <Switch
              label={t("deviceLabel")}
              value={device}
              onChange={setDevice}
              options={(Object.keys(devices) as Device[]).map((name) => ({
                value: name,
                label: t(`devices.${name}`),
                icon: devices[name].icon,
              }))}
              className="hidden lg:flex"
            />
          )}
          <Switch
            label={t("viewLabel")}
            value={view}
            onChange={setView}
            options={(Object.keys(views) as View[]).map((name) => ({
              value: name,
              label: t(`views.${name}`),
              icon: views[name],
            }))}
            className="flex"
          />
          <a
            href={url}
            target="_blank"
            rel="noopener"
            aria-label={t("actions.newTab")}
            title={t("actions.newTab")}
            className={`${round} max-md:hidden`}
          >
            <ExternalLink className="size-[1.15rem]" />
          </a>
          <CopyCodeButton
            key={id}
            section={section}
            id={id}
            className="max-sm:w-full"
          />
        </>
      }
    >
      {view === "code" ? (
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <SourceCode key={id} url={url} />
        </div>
      ) : (
        <div
          className={`min-h-0 flex-1 ${device === "desktop" ? "" : "bg-foreground/5 p-5"}`}
        >
          <iframe
            key={id}
            src={url}
            title={design.name[locale]}
            sandbox="allow-scripts allow-forms"
            allow="clipboard-write"
            style={{ width: devices[device].width }}
            className={`mx-auto block h-full max-w-full border-0 bg-white transition-[width] duration-500 ease-out-expo ${device === "desktop" ? "" : "rounded-2xl shadow-(--shadow)"}`}
          />
        </div>
      )}
    </FullDialog>
  );
}
