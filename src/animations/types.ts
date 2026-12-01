import type { motionConfig } from "@/lib/animation-config";

/** Which of the media queries in motionConfig.queries currently match. */
export type MotionConditions = Record<keyof typeof motionConfig.queries, boolean>;

/** Optional teardown for anything GSAP's context cannot revert on its own. */
export type Cleanup = (() => void) | void;

export const select = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);

export const selectAll = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));
