import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { selectAll, type Cleanup } from "./types";

/** Counts each [data-count] number up from zero the first time it scrolls into view. */
export function counters(): Cleanup {
  const { duration, ease } = motionConfig.counter;

  const items = selectAll("[data-count]").map((el) => {
    const final = el.textContent ?? "";
    const end = Number(el.dataset.count);
    const format = (value: number) => String(Math.round(value)).padStart(final.length, "0");
    const state = { value: 0 };

    el.textContent = format(0);
    gsap.to(state, {
      value: end,
      duration,
      ease,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = format(state.value);
      },
    });
    return { el, final };
  });

  return () => {
    for (const { el, final } of items) el.textContent = final;
  };
}
