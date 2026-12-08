"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import type { Cleanup, MotionConditions } from "@/animations/types";
import { marquee } from "@/animations/marquee";
import { heroScroll } from "@/animations/hero";
import { counters } from "@/animations/counters";
import { projects } from "@/animations/projects";
import { experience } from "@/animations/experience";
import { coverSkills, scrambleLabels, sectionTones } from "@/animations/transitions";
import { contact } from "@/animations/contact";
import { chapterIntros } from "@/animations/chapters";
import { pointerEffects } from "@/animations/pointer";
import { hoverPolish } from "@/animations/polish";

/**
 * Sets up every scroll-driven animation on the page. Rendered last in page.tsx so the
 * sections exist by the time it runs. Everything sits inside gsap.matchMedia(), so it
 * is rebuilt when a breakpoint flips and fully reverted on unmount.
 *
 * With prefers-reduced-motion nothing here runs: no pinning, scrub or parallax. The
 * simple fades that remain come from Reveal.tsx and the CSS in globals.css.
 */
export default function MotionRoot() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(motionConfig.queries, (context) => {
      const c = context.conditions as MotionConditions;
      if (c.reduce) return;

      // Page order matters: pins must be created before the triggers below them.
      const cleanups: Cleanup[] = [
        marquee(),
        heroScroll(c),
        counters(),
        coverSkills(c),
        projects(c),
        experience(c),
        contact(),
        sectionTones(),
        scrambleLabels(),
        chapterIntros(),
        pointerEffects(c),
        hoverPolish(c),
      ];

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return () => {
        for (const cleanup of cleanups) cleanup?.();
      };
    });

    // Web fonts change heights after first paint; measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
