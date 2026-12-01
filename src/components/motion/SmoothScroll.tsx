"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { motionConfig } from "@/lib/animation-config";

/** Inertial scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. Off for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia(motionConfig.queries.reduce);
    let lenis: Lenis | null = null;
    const raf = (time: number) => lenis?.raf(time * 1000);

    const stop = () => {
      if (!lenis) return;
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenis = null;
      setLenis(null);
    };

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: motionConfig.lenis.lerp,
        wheelMultiplier: motionConfig.lenis.wheelMultiplier,
      });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    };

    const apply = () => (reduce.matches ? stop() : start());
    apply();
    reduce.addEventListener("change", apply);

    return () => {
      reduce.removeEventListener("change", apply);
      stop();
    };
  }, []);

  return null;
}
