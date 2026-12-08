"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";

/**
 * Reveals an image the first time it comes on screen: its frame wipes open top to
 * bottom while the image inside settles from slightly zoomed in. Fill a positioned
 * parent with it (className="absolute inset-0") and put the <Image fill> inside.
 *
 * The hidden state is only applied once the script runs, so the image is always in the
 * page for crawlers. With reduced motion it is simply shown.
 */
export default function ImageReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const outer = frame.current;
      const image = inner.current;
      if (!outer || !image || !contextSafe || !motionLayer.features.imageReveal) return;
      if (window.matchMedia(motionConfig.queries.reduce).matches) return;

      const cfg = motionLayer.imageReveal;
      gsap.set(outer, { clipPath: "inset(0% 0% 100% 0%)" });
      gsap.set(image, { scale: cfg.scale });

      const reveal = contextSafe(() => {
        gsap.to(outer, { clipPath: "inset(0% 0% 0% 0%)", duration: cfg.duration, ease: cfg.ease, clearProps: "clipPath" });
        gsap.to(image, { scale: 1, duration: cfg.duration * 1.2, ease: cfg.ease, clearProps: "transform" });
      });

      // IntersectionObserver, not ScrollTrigger: it also sees cards arriving sideways
      // in the pinned Projects track.
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          reveal();
        },
        { threshold: cfg.threshold },
      );
      // Watch the parent: the frame itself is fully clipped away, so it never counts as visible.
      observer.observe(outer.parentElement ?? outer);
      return () => observer.disconnect();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={className}>
      <div ref={inner} className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
