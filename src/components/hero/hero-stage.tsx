"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Vector2 } from "three/src/math/Vector2.js";
import { LogoMark } from "@/components/ui/logo";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { queries } from "@/lib/media";
import { sceneReady, useIntroDone } from "@/lib/signal";

const SandScene = dynamic(() => import("./sand-scene"), { ssr: false });

type Mode = "waiting" | "full" | "lite" | "still";

function chooseMode(): Mode {
  if (matchMedia(queries.reducedMotion).matches) return "still";
  const probe = document.createElement("canvas").getContext("webgl2");
  if (!probe) return "still";
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  const small = !matchMedia(queries.wide).matches;
  return small || navigator.hardwareConcurrency <= 4 ? "lite" : "full";
}

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const pointer = useRef(new Vector2(0, 0));
  const [mode, setMode] = useState<Mode>("waiting");
  const [visible, setVisible] = useState(true);
  const introDone = useIntroDone();

  // The scene is a separate download that starts once the page has rendered.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const chosen = chooseMode();
      setMode(chosen);
      if (chosen === "still") sceneReady.fire();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Nothing is drawn while the hero is out of sight.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onMove(event: PointerEvent) {
      pointer.current.set(
        (event.clientX / innerWidth) * 2 - 1,
        1 - (event.clientY / innerHeight) * 2,
      );
    }
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          scroll.current = self.progress;
        },
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      {mode === "still" && (
        <div className="absolute inset-x-0 top-[11svh] grid place-items-center">
          <div className="absolute size-[60vmin] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />
          <LogoMark className="relative h-[34svh]" />
        </div>
      )}
      {(mode === "full" || mode === "lite") && (
        <SandScene
          scroll={scroll}
          pointer={pointer}
          forming={introDone}
          visible={visible}
          lite={mode === "lite"}
        />
      )}
      {/* Settles the dunes behind the text and blends into the next section. */}
      <div className="absolute inset-x-0 top-[42%] mx-auto h-[56%] max-w-[72rem] bg-[radial-gradient(closest-side,var(--background)_25%,transparent)] opacity-65" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background to-transparent" />
    </div>
  );
}
