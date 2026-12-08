"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";

const cfg = motionLayer.preloader;

/**
 * First-visit loader: counter, name and a progress line, then the layer lifts off and
 * the hero text reveal plays. It is purely an overlay: the page underneath is fully
 * rendered and stays in the DOM the whole time. Whether it runs is decided before first
 * paint by the inline script in src/lib/preloader-script.ts.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || html.dataset.preloader !== "run") return;

    html.dataset.preloaderJs = "1";
    el.style.display = "flex";
    lockScroll("preloader");

    const reduce = window.matchMedia(motionConfig.queries.reduce).matches;
    const mobile = window.matchMedia(motionConfig.queries.mobile).matches;
    let cancelled = false;
    let exiting = false;

    const state = { value: 0 };
    const render = () => {
      if (count.current) count.current.textContent = String(Math.round(state.value)).padStart(2, "0");
      if (line.current) gsap.set(line.current, { scaleX: state.value / 100 });
    };

    const end = () => {
      el.style.display = "none";
      unlockScroll("preloader");
    };

    const ctx = gsap.context(() => {});

    const exit = () => {
      if (cancelled || exiting) return;
      exiting = true;
      window.removeEventListener("pointerdown", exit);
      window.removeEventListener("keydown", exit);
      try {
        sessionStorage.setItem(cfg.sessionKey, "1");
      } catch {
        // Storage blocked: the loader simply shows again next time.
      }

      ctx.add(() => {
        if (reduce) {
          html.dataset.preloader = "done";
          gsap.to(el, { opacity: 0, duration: cfg.reducedFade, ease: "none", onComplete: end });
          return;
        }
        gsap.killTweensOf(state);
        gsap
          .timeline({ onComplete: end })
          .to(state, { value: 100, duration: cfg.finishDuration, ease: "power2.out", onUpdate: render })
          .to(el, { yPercent: -100, duration: cfg.exitDuration, ease: cfg.exitEase })
          // Releases the hero text reveal partway through the lift.
          .add(() => {
            html.dataset.preloader = "done";
          }, `<${cfg.heroLead}`);
      });
    };

    const wait = (seconds: number) => new Promise<void>((resolve) => setTimeout(resolve, seconds * 1000));
    const portrait = document.querySelector<HTMLImageElement>("[data-hero-portrait] img");
    const imageReady =
      !portrait || portrait.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            portrait.addEventListener("load", () => resolve(), { once: true });
            portrait.addEventListener("error", () => resolve(), { once: true });
          });
    const assetsReady = Promise.all([document.fonts?.ready, imageReady]);
    const ready = Promise.race([assetsReady, wait(cfg.maxWait)]);

    if (reduce) {
      ready.then(exit);
    } else {
      const countDuration = mobile ? cfg.mobileCountDuration : cfg.countDuration;
      ctx.add(() => {
        gsap.to(state, { value: 90, duration: countDuration, ease: "power1.out", onUpdate: render });
      });
      Promise.all([ready, wait(countDuration)]).then(exit);
      // Any click or key skips it.
      window.addEventListener("pointerdown", exit);
      window.addEventListener("keydown", exit);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", exit);
      window.removeEventListener("keydown", exit);
      ctx.revert();
      unlockScroll("preloader");
    };
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <p className="label flex items-center justify-between gap-4">
          <span>{cfg.name}</span>
          <span className="preloader-motion opacity-60">Click or press a key to skip</span>
        </p>

        <div>
          <p className="preloader-motion display flex items-start text-[clamp(7rem,34vw,22rem)] leading-[0.8] tabular-nums">
            <span ref={count}>00</span>
            <span className="text-[0.3em] text-signal">%</span>
          </p>
          <p className="display mt-4 text-[clamp(1.75rem,6vw,4rem)] rgb-split">{cfg.name}</p>
          <span className="preloader-motion mt-5 block h-[3px] w-full bg-ink/15">
            {/* Inline transform, not a Tailwind scale class: GSAP animates `transform`. */}
            <span ref={line} className="block h-full origin-left bg-signal" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      </div>
    </div>
  );
}
