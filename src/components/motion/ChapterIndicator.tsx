"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";

const { chapters, indicator: cfg } = motionLayer;
const total = String(chapters.length).padStart(2, "0");

/**
 * Fixed "02 / 05 — Skills" tag. Each chapter's ScrollTrigger makes it the current one
 * as its top passes the line set in motionLayer.indicator.start; the number and title
 * then swap with a vertical slide. Hidden over the hero, which is not a chapter.
 *
 * Decorative: the navbar already marks the current section for assistive tech.
 */
export default function ChapterIndicator() {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const shown = useRef(-1);
  const [active, setActive] = useState(-1);

  // Mounted after MotionRoot, so the pins above each chapter already exist.
  useGSAP(() => {
    chapters.forEach((chapter, idx) => {
      ScrollTrigger.create({
        trigger: `#${chapter.id}`,
        start: cfg.start,
        end: "max",
        onEnter: () => setActive(idx),
        // Scrolling back up past a chapter's top hands over to the one before it.
        onLeaveBack: () => setActive(idx - 1),
      });
    });
  });

  useGSAP(
    () => {
      const el = root.current;
      const slots = [number.current, title.current];
      if (!el || !slots[0] || !slots[1]) return;

      const previous = shown.current;
      shown.current = active;
      const reduce = window.matchMedia(motionConfig.queries.reduce).matches;
      const write = () => {
        const chapter = chapters[active];
        if (!chapter) return;
        slots[0]!.textContent = chapter.number;
        slots[1]!.textContent = chapter.title;
      };

      gsap.killTweensOf([el, ...slots]);

      if (active < 0) {
        gsap.to(el, { autoAlpha: 0, yPercent: reduce ? 0 : 40, duration: reduce ? 0 : cfg.swapDuration / 2 });
        return;
      }

      // Appearing from hidden, or reduced motion: no swap, just show it.
      if (previous < 0 || reduce) {
        write();
        gsap.set(slots, { yPercent: 0 });
        gsap.to(el, { autoAlpha: 1, yPercent: 0, duration: reduce ? 0 : cfg.swapDuration / 2 });
        return;
      }

      // Going down the page the old text leaves upwards; going back up, downwards.
      const direction = active > previous ? 1 : -1;
      gsap.set(el, { autoAlpha: 1, yPercent: 0 });
      gsap
        .timeline({ defaults: { duration: cfg.swapDuration / 2, stagger: 0.04 } })
        .to(slots, { yPercent: -110 * direction, ease: "power3.in" })
        .add(write)
        .fromTo(slots, { yPercent: 110 * direction }, { yPercent: 0, ease: "power3.out" });
    },
    { dependencies: [active] },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="label pointer-events-none fixed bottom-4 left-4 z-40 flex items-stretch brut bg-paper text-ink sm:bottom-6 sm:left-6"
      style={{ visibility: "hidden", opacity: 0 }}
    >
      <span className="flex items-center gap-1.5 bg-signal px-2.5 py-2 text-signal-fg">
        <span className="block overflow-hidden">
          <span ref={number} className="block tabular-nums" />
        </span>
        <span className="opacity-60">/ {total}</span>
      </span>
      <span className="flex items-center px-2.5 py-2">
        <span className="block overflow-hidden">
          <span ref={title} className="block" />
        </span>
      </span>
    </div>
  );
}
