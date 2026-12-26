import { useTranslations } from "next-intl";
import { TiltCard } from "@/components/ui/tilt-card";

export function CardsPreview() {
  const t = useTranslations("Previews.cards");

  return (
    <div className="h-full p-6 lg:p-7">
      <TiltCard className="flex min-h-80 flex-col rounded-3xl border border-line bg-raised p-3 shadow-(--shadow)">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 260"
          preserveAspectRatio="xMidYMid slice"
          className="min-h-0 w-full flex-1 translate-z-[30px] rounded-2xl"
        >
          <defs>
            <linearGradient id="card-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#14285a" />
              <stop offset="0.6" stopColor="#7a6a7c" />
              <stop offset="1" stopColor="#f0d488" />
            </linearGradient>
            <linearGradient id="card-dune" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3d98f" />
              <stop offset="1" stopColor="#a87c22" />
            </linearGradient>
          </defs>
          <rect width="240" height="260" fill="url(#card-sky)" />
          <circle cx="172" cy="96" r="24" fill="#fff1c9" />
          <path
            d="M0 176C60 150 120 166 240 142V260H0Z"
            fill="#c9a03a"
            opacity="0.55"
          />
          <path
            d="M0 214C52 206 98 176 132 158C128 188 160 206 138 260H0Z"
            fill="url(#card-dune)"
          />
          <path
            d="M132 158C170 168 200 196 240 204V260H138C160 206 128 188 132 158Z"
            fill="#14285a"
          />
        </svg>
        <div className="px-3 pt-5 pb-3">
          <p className="text-xl font-semibold">{t("title")}</p>
          <p className="mt-1 text-sm text-muted">{t("text")}</p>
        </div>
      </TiltCard>
    </div>
  );
}
