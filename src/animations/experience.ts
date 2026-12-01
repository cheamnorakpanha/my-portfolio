import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { select, selectAll, type MotionConditions } from "./types";

/** Work.log: the timeline line draws itself on scroll and each entry slides in from alternating sides. */
export function experience(c: MotionConditions) {
  const log = select("[data-worklog]");
  if (!log) return;
  const line = select("[data-worklog-line]", log);
  const cfg = motionConfig.experience;
  const offset = c.mobile ? cfg.entryX / 2 : cfg.entryX;

  if (line) {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: log, start: "top 75%", end: "bottom 60%", scrub: cfg.lineScrub },
      },
    );
  }

  selectAll("[data-worklog-entry]", log).forEach((entry, idx) => {
    gsap.from(entry, {
      x: idx % 2 ? offset : -offset,
      opacity: 0,
      duration: cfg.entryDuration,
      ease: cfg.entryEase,
      scrollTrigger: { trigger: entry, start: "top 80%", once: true },
    });
  });
}
