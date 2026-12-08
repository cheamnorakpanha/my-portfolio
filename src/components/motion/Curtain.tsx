"use client";

import { useEffect } from "react";
import { navigateTo } from "@/animations/curtain";

/**
 * The accent bar that crosses the screen on deliberate navigation (see
 * src/animations/curtain.ts), plus one listener that sends every in-page link
 * ("#projects") through it. Links that handle their own click are left alone.
 */
export default function Curtain() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#" || !document.querySelector(hash)) return;
      e.preventDefault();
      navigateTo(hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div
      data-curtain
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[8600] bg-signal"
      style={{ visibility: "hidden" }}
    />
  );
}
