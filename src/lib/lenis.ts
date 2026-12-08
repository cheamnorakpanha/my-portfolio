import type Lenis from "lenis";
import { motionConfig } from "./animation-config";

let instance: Lenis | null = null;

/** Who currently needs the page held still: "preloader", "chapter-menu", "project-dialog"... */
const locks = new Set<string>();

const applyLock = () => {
  const locked = locks.size > 0;
  // Covers reduced motion too, where Lenis is not running.
  document.documentElement.classList.toggle("scroll-locked", locked);
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
};

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
  if (lenis && locks.size > 0) lenis.stop();
};

export const getLenis = () => instance;

/**
 * Stop the page scrolling until every caller has unlocked again. Always go through
 * these instead of calling lenis.stop()/start() directly: with a loader, a menu and a
 * dialog all able to hold the page, one of them closing must not release the others.
 */
export function lockScroll(reason: string) {
  locks.add(reason);
  applyLock();
}

export function unlockScroll(reason: string) {
  locks.delete(reason);
  applyLock();
}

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

  // The hero is the top of the page; "#home" would otherwise stop one navbar short of it.
  if (target === "#home") target = 0;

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
