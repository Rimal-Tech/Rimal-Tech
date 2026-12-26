"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Playground } from "@/components/previews/playground";
import { ButtonLink } from "@/components/ui/button-link";
import { gsap, useGSAP } from "@/lib/gsap";
import { queries, useMedia } from "@/lib/media";
import { GalleryWall } from "./gallery-wall";

const offerings = ["gallery", "components"] as const;

// On wide screens the section stays put while scrolling swaps its content.
// On small screens, or with reduced motion, the two halves simply stack.
export function Offerings() {
  const t = useTranslations("Offerings");
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pinned = useMedia(queries.pinned);

  useGSAP(
    () => {
      gsap.matchMedia().add(queries.pinned, () => {
        const [firstText, secondText] =
          gsap.utils.toArray<HTMLElement>("[data-text]");
        const [firstStage, secondStage] =
          gsap.utils.toArray<HTMLElement>("[data-stage]");
        const [firstBar, secondBar] =
          gsap.utils.toArray<HTMLElement>("[data-bar]");

        gsap
          .timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: stage.current,
              pin: true,
              start: "top top",
              end: "+=190%",
              scrub: 0.6,
            },
          })
          .fromTo(
            firstBar,
            { scaleX: 0 },
            { scaleX: 1, duration: 4, ease: "none" },
            0,
          )
          .to(firstText, { autoAlpha: 0, y: -60, duration: 1 }, 3.4)
          // Even an empty blur softens the text, so it's only on while moving.
          .set(firstStage, { filter: "blur(0px)" }, 3.4)
          .to(
            firstStage,
            {
              autoAlpha: 0,
              scale: 0.86,
              rotateY: 24,
              filter: "blur(14px)",
              duration: 1.3,
            },
            3.4,
          )
          .fromTo(
            secondText,
            { autoAlpha: 0, y: 60 },
            { autoAlpha: 1, y: 0, duration: 1 },
            4.2,
          )
          .fromTo(
            secondStage,
            {
              autoAlpha: 0,
              scale: 0.86,
              rotateY: -24,
              filter: "blur(14px)",
            },
            {
              autoAlpha: 1,
              scale: 1,
              rotateY: 0,
              filter: "blur(0px)",
              duration: 1.3,
            },
            4,
          )
          .set(secondStage, { filter: "none" }, 5.3)
          .fromTo(
            secondBar,
            { scaleX: 0 },
            { scaleX: 1, duration: 4, ease: "none" },
            4.4,
          );
      });
    },
    { scope: root },
  );

  const stacked = "pinned:col-start-1 pinned:row-start-1";

  return (
    <section ref={root} id="offerings" className="relative overflow-x-clip">
      {/* While pinned, the second half is on show at the end of the stretch. */}
      <span
        id={pinned ? "components" : undefined}
        className="absolute bottom-[calc(100svh-4.5rem)]"
      />
      {/* Pinning wraps the stage in a new element. This one keeps React's
          place in the document. */}
      <div>
        <div
          ref={stage}
          className="page-width flex flex-col justify-center py-24 pinned:h-svh pinned:py-0 pinned:pt-20"
        >
          <h2 className="text-xl font-medium text-gold-text">{t("title")}</h2>

          <div className="mt-6 grid items-center gap-x-10 xl:gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.7fr] xl:grid-cols-[1fr_1.45fr]">
            {offerings.map((key, index) => (
              <div key={key} className="contents">
                <div
                  data-text
                  id={index && !pinned ? "components" : undefined}
                  className={`${stacked} ${index ? "mt-14 lg:mt-0" : ""}`}
                >
                  <h3 className="h-section">{t(`${key}.title`)}</h3>
                  <p className="mt-5 mb-8 max-w-[30rem] text-lg leading-relaxed text-muted">
                    {t(`${key}.description`)}
                  </p>
                  <ButtonLink
                    href="#gallery"
                    variant={index ? "gold" : "glass"}
                  >
                    {t(`${key}.action`)}
                  </ButtonLink>
                </div>
                <div
                  className={`min-w-0 perspective-[1600px] pinned:col-start-2 pinned:row-start-1`}
                >
                  <div data-stage>
                    {key === "gallery" ? (
                      <div className="h-[24rem] lg:h-[min(38rem,72svh)]">
                        <GalleryWall />
                      </div>
                    ) : (
                      <Playground />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-8 hidden w-40 gap-2 pinned:flex"
          >
            {offerings.map((key) => (
              <span
                key={key}
                className="h-1 flex-1 overflow-hidden rounded-full bg-line"
              >
                <span
                  data-bar
                  className="block h-full origin-[left_center] rounded-full bg-sand rtl:origin-[right_center]"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
