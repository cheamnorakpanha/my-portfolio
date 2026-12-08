import { gsap } from "@/lib/gsap";
import { motionLayer } from "@/lib/motion-config";
import { select, selectAll } from "./types";

/**
 * Chapter intro, once per section header ([data-chapter-intro] in SectionHeader.tsx):
 * the giant number wipes in while drifting left, and each heading line rises out of its
 * mask. This composes with what the header already does (the whole heading slides in
 * via Reveal, the tag scrambles): it animates the lines inside, not the heading itself.
 */
export function chapterIntros() {
  if (!motionLayer.features.chapterIntro) return;
  const cfg = motionLayer.intro;
  // Room for the type's chromatic fringe and the highlight's tilt while the mask is on.
  const maskOn = "inset(-0.06em -2rem -0.04em -2rem)";

  for (const header of selectAll("[data-chapter-intro]")) {
    const number = select("[data-chapter-number]", header);
    const masks = selectAll("[data-chapter-mask]", header);
    const lines = selectAll("[data-chapter-line]", header);

    const tl = gsap.timeline({
      defaults: { duration: cfg.duration, ease: cfg.ease },
      scrollTrigger: { trigger: header, start: cfg.start, once: true },
    });

    if (number) {
      tl.fromTo(
        number,
        { clipPath: "inset(0% 0% 0% 100%)", x: cfg.numberDrift },
        { clipPath: "inset(0% 0% 0% 0%)", x: 0, clearProps: "clipPath,transform" },
        0,
      );
    }

    if (lines.length) {
      gsap.set(masks, { clipPath: maskOn });
      tl.fromTo(lines, { yPercent: 118 }, { yPercent: 0, stagger: cfg.lineStagger, clearProps: "transform" }, 0)
        // Masks come off once the lines have landed, so the glitch slices can overhang again.
        .set(masks, { clearProps: "clipPath" });
    }
  }
}
