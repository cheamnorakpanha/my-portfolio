import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { select, type MotionConditions } from "./types";

/**
 * Hero on scroll. Desktop: the hero pins while the next section slides over it; the
 * giant name scales up and fades, the portrait drifts, and the whole stage shrinks and
 * dims. Smaller screens: no pin, only a light scrubbed parallax.
 * (The load-in is CSS: see the hero keyframes in globals.css.)
 */
export function heroScroll(c: MotionConditions) {
  const hero = select("[data-hero]");
  if (!hero) return;
  const stage = select("[data-hero-stage]", hero);
  const name = select("[data-hero-name]", hero);
  const portrait = select("[data-hero-portrait]", hero);
  const { scroll } = motionConfig.hero;
  const { coverScale, coverDim } = motionConfig.transitions;

  if (c.desktop) {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: () => `+=${window.innerHeight * scroll.pinLength}`,
        pin: true,
        pinSpacing: false,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    if (name) tl.to(name, { scale: scroll.nameScale, opacity: 0, duration: 0.7 }, 0);
    if (portrait) tl.to(portrait, { yPercent: scroll.portraitShift, duration: 1 }, 0);
    if (stage) tl.to(stage, { scale: coverScale, opacity: coverDim, ease: "power1.in", duration: 0.75 }, 0.25);
    return;
  }

  const scrollTrigger = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
  if (name) gsap.to(name, { scale: scroll.mobileNameScale, opacity: 0.2, ease: "none", scrollTrigger });
  if (portrait) gsap.to(portrait, { yPercent: scroll.mobilePortraitShift, ease: "none", scrollTrigger });
}
