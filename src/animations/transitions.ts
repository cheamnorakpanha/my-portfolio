import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { select, selectAll, type Cleanup, type MotionConditions } from "./types";

/**
 * Skills -> Projects: Skills pins at its bottom edge, shrinks and dims while Projects
 * slides over it. (Hero -> About is the same move and lives in hero.ts.)
 */
export function coverSkills(c: MotionConditions) {
  if (!c.tabletUp) return;
  const section = select("#skills");
  const inner = section && select("[data-cover-inner]", section);
  if (!section || !inner) return;
  const { coverScale, coverDim, coverLength } = motionConfig.transitions;

  gsap.to(inner, {
    scale: coverScale,
    opacity: coverDim,
    // Shrink around the middle of what is on screen, not the middle of the tall section.
    transformOrigin: () => `50% ${inner.offsetHeight - window.innerHeight / 2}px`,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "bottom bottom",
      end: () => `+=${window.innerHeight * coverLength}`,
      pin: true,
      pinSpacing: false,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
}

/** Fades each section's tint overlay ([data-tone]) in while that section is the active one. */
export function sectionTones() {
  const { toneDuration } = motionConfig.transitions;
  for (const tone of selectAll("[data-tone]")) {
    ScrollTrigger.create({
      trigger: tone.parentElement,
      start: "top 55%",
      end: "bottom 45%",
      onToggle: (self) => {
        gsap.to(tone, { opacity: self.isActive ? 1 : 0, duration: toneDuration, overwrite: true });
      },
    });
  }
}

/** Scrambles the numbered section labels ([data-scramble]) into place as they enter. */
export function scrambleLabels(): Cleanup {
  const { duration, chars } = motionConfig.transitions.scramble;
  const random = () => chars[Math.floor(Math.random() * chars.length)];

  const items = selectAll("[data-scramble]").map((el) => {
    const final = el.textContent ?? "";
    const state = { progress: 0 };
    gsap.to(state, {
      progress: 1,
      duration,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        const settled = Math.floor(state.progress * final.length);
        let text = final.slice(0, settled);
        for (const ch of final.slice(settled)) text += ch === " " ? " " : random();
        el.textContent = text;
      },
      onComplete: () => {
        el.textContent = final;
      },
    });
    return { el, final };
  });

  return () => {
    for (const { el, final } of items) el.textContent = final;
  };
}
