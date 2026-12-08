import { motionLayer } from "@/lib/motion-config";
import type { Cleanup, MotionConditions } from "./types";

/**
 * Mouse-only hover polish. Marks <html data-hover-polish>, which switches on the CSS
 * for the button fill, the cover zoom and the alternate-image iris (globals.css), and
 * tells each button (.brut-btn) which side the pointer came in from, so its fill sweeps
 * in from that side and back out towards wherever the pointer leaves.
 */
export function hoverPolish(c: MotionConditions): Cleanup {
  if (!c.finePointer || !motionLayer.features.hoverPolish) return;
  const html = document.documentElement;
  html.dataset.hoverPolish = "";

  const onCross = (e: PointerEvent) => {
    const button = e.target instanceof Element ? e.target.closest<HTMLElement>(".brut-btn") : null;
    if (!button) return;
    // Moving between the button's own children is not an entry or an exit.
    if (e.relatedTarget instanceof Node && button.contains(e.relatedTarget)) return;
    const rect = button.getBoundingClientRect();
    button.style.setProperty("--fill-origin", e.clientX < rect.left + rect.width / 2 ? "left" : "right");
  };

  document.addEventListener("pointerover", onCross, { passive: true });
  document.addEventListener("pointerout", onCross, { passive: true });

  return () => {
    document.removeEventListener("pointerover", onCross);
    document.removeEventListener("pointerout", onCross);
    delete html.dataset.hoverPolish;
  };
}
