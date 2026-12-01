import type Lenis from "lenis";
import { motionConfig } from "./animation-config";

let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

/**
 * Where an element sits in the normal page flow. A section that ScrollTrigger has
 * pinned is moved out of place while (and after) it is pinned; its `.pin-spacer`
 * wrapper keeps the real position, so measure that instead.
 */
export const flowBox = (el: HTMLElement): HTMLElement =>
  el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;

/**
 * Scroll to a section id ("#about"), an element or a pixel position. Uses Lenis when
 * it is running and falls back to native scrolling (reduced motion, or before it boots).
 */
export function scrollToTarget(target: string | number | HTMLElement, options: { immediate?: boolean } = {}) {
  const { navOffset, scrollToDuration } = motionConfig.lenis;

  if (typeof target === "number") {
    if (instance) instance.scrollTo(target, { duration: scrollToDuration, immediate: options.immediate });
    else window.scrollTo({ top: target });
    return;
  }

  const found = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!found) return;
  const el = flowBox(found);

  if (instance) {
    instance.scrollTo(el, { offset: navOffset, duration: scrollToDuration, immediate: options.immediate });
  } else {
    el.scrollIntoView();
  }
}
