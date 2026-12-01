import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { motionConfig } from "@/lib/animation-config";
import { select, selectAll, type Cleanup, type MotionConditions } from "./types";

/** Fired by Projects.tsx once a filter change has settled. */
export const PROJECTS_FILTERED = "projects:filtered";

/**
 * Projects. When the window is big enough (queries.hscroll) the frame pins and the
 * cards travel sideways as the page scrolls, with each image drifting slower than its
 * card. Otherwise the cards stay stacked and fade up as they enter.
 */
export function projects(c: MotionConditions): Cleanup {
  const frame = select("[data-projects-pin]");
  const track = select("[data-projects-track]");
  if (!frame || !track) return;
  const cfg = motionConfig.projects;

  if (!c.hscroll) {
    for (const card of selectAll("[data-project-card]", track)) {
      gsap.from(card, {
        y: cfg.stackReveal.y,
        opacity: 0,
        duration: cfg.stackReveal.duration,
        ease: cfg.stackReveal.ease,
        scrollTrigger: { trigger: card, start: "top 90%", once: true },
      });
    }
    return;
  }

  const distance = () => Math.max(track.offsetWidth - window.innerWidth, 0);

  const travel = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: frame,
      start: "top top",
      end: () => `+=${Math.max(distance() * cfg.lengthFactor, 1)}`,
      pin: true,
      scrub: cfg.scrub,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // Inner parallax, rebuilt whenever the filter swaps the cards.
  let parallax: gsap.core.Tween[] = [];
  const buildParallax = () => {
    for (const tween of parallax) {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
    parallax = selectAll("[data-project-img]", track).map((img) =>
      gsap.fromTo(
        img,
        { xPercent: -cfg.imageParallax },
        {
          xPercent: cfg.imageParallax,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest("li"),
            containerAnimation: travel,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        },
      ),
    );
  };
  buildParallax();

  const onFiltered = () => {
    const pin = travel.scrollTrigger;
    const wasInside = pin ? pin.isActive : false;
    ScrollTrigger.refresh();
    buildParallax();
    // The track just changed length: restart it from the first card.
    if (pin && wasInside) scrollToTarget(pin.start, { immediate: true });
  };
  window.addEventListener(PROJECTS_FILTERED, onFiltered);

  return () => {
    window.removeEventListener(PROJECTS_FILTERED, onFiltered);
    for (const tween of parallax) {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
    gsap.set(selectAll("[data-project-img]", track), { clearProps: "transform" });
  };
}
