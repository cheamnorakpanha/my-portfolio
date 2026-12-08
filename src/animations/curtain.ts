import { gsap } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";
import { select } from "./types";

let busy = false;

interface NavigateOptions {
  /**
   * An element that plays the covering half instead of the page curtain (the chapter
   * menu uses its own bar, because a modal dialog sits above everything on the page).
   */
  cover?: HTMLElement | null;
  /** Called once the screen is fully covered, before the page jumps. */
  onCovered?: () => void;
}

/**
 * Go to a section ("#skills") the way a nav link should: an accent bar crosses the
 * screen left to right, the page jumps underneath it, and the bar clears. Used only for
 * deliberate navigation, never while scrolling, so it cannot fight the scroll wipes.
 *
 * With reduced motion, or with the curtain switched off, the page just goes there.
 * Returns false if a curtain is already crossing and this call was ignored.
 */
export function navigateTo(target: string, { cover, onCovered }: NavigateOptions = {}): boolean {
  const curtain = select("[data-curtain]");
  const reduce = window.matchMedia(motionConfig.queries.reduce).matches;

  if (reduce || !curtain || !motionLayer.features.curtain) {
    onCovered?.();
    scrollToTarget(target, { immediate: reduce });
    return true;
  }
  if (busy) return false;
  busy = true;

  const cfg = motionLayer.curtain;
  const covering = cover ?? curtain;

  gsap
    .timeline({
      onComplete: () => {
        busy = false;
      },
    })
    .set(covering, { visibility: "visible", transformOrigin: "0% 50%", scaleX: 0 })
    .to(covering, { scaleX: 1, duration: cfg.cover, ease: cfg.ease })
    .add(() => {
      // Hand over to the page curtain, then move the page while nothing is visible.
      gsap.set(curtain, { visibility: "visible", transformOrigin: "100% 50%", scaleX: 1 });
      onCovered?.();
      scrollToTarget(target, { immediate: true });
    })
    .to(curtain, { scaleX: 0, duration: cfg.clear, ease: cfg.ease }, `+=${cfg.hold}`)
    .set(curtain, { visibility: "hidden" });
  return true;
}
