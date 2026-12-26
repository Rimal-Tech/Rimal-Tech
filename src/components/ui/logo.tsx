import { goldPath, logoViewBox, stemPath } from "./logo-paths";

// Traced from public/logo.png. The stem is navy on light backgrounds and white
// on dark ones, where navy would disappear.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={logoViewBox} aria-hidden="true" className={className}>
      <path fill="var(--stem)" d={stemPath} />
      <path fill="#C9A03A" d={goldPath} />
    </svg>
  );
}

export function Logo() {
  return (
    <span dir="ltr" className="inline-flex h-11 items-center gap-2.5">
      <LogoMark className="h-7 w-auto" />
      <span className="text-[1.05rem] font-semibold tracking-tight whitespace-nowrap">
        Rimal Tech
      </span>
    </span>
  );
}
