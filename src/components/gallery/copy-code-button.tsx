"use client";

import { useTranslations } from "next-intl";
import { CopyButton } from "@/components/ui/copy-button";
import { designUrl } from "@/lib/designs";
import type { DesignSection } from "@/lib/site";

export async function fetchDesign(url: string, signal?: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.text();
}

export function CopyCodeButton({
  section,
  id,
  className,
}: {
  section: DesignSection;
  id: string;
  className?: string;
}) {
  const t = useTranslations("Designs.actions");

  return (
    <CopyButton
      text={() => fetchDesign(designUrl(section, id))}
      label={t("copy")}
      className={className}
    />
  );
}
