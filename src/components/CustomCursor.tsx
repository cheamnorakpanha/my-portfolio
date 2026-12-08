"use client";

import React, { useEffect, useState, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";

const INTERACTIVE = "a, button, input, textarea, select, [role='button'], [data-cursor='hover']";

/**
 * Dot + trailing ring that replace the system cursor on mouse devices. The ring grows
 * over anything clickable. Over an element (or inside one) marked with
 * data-cursor-label="View" / "Drag" / "Copy", the ring gives way to a labelled disc.
 */
export default function CustomCursor() {
  const isFinePointer = React.useSyncExternalStore(
    () => () => {},
    () => typeof window !== "undefined" && window.matchMedia(motionConfig.queries.finePointer).matches,
    () => false
  );
  const [isHovered, setIsHovered] = useState(false);
  const [, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const isClickingRef = useRef(false);

  useEffect(() => {
    if (!isFinePointer) return;

    document.body.classList.add("custom-cursor-enabled");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let label = "";
    let labelScale = 0;

    // Check if cursor is over clickable/interactive elements
    const readTarget = (target: Element | null) => {
      if (target) {
        const interactiveEl = target.closest(INTERACTIVE);
        const interactive = Boolean(interactiveEl);
        if (interactive !== isHoveredRef.current) {
          isHoveredRef.current = interactive;
          setIsHovered(interactive);
        }

        // A label applies unless something clickable sits between it and the pointer:
        // a link inside a "Drag" rail should read as a link.
        let next = "";
        if (motionLayer.features.cursor) {
          const labelled = target.closest<HTMLElement>("[data-cursor-label]:not(dialog *)");
          const shadowed = labelled && interactiveEl && interactiveEl !== labelled && labelled.contains(interactiveEl);
          if (labelled && !shadowed) next = labelled.dataset.cursorLabel ?? "";
        }
        if (next !== label) {
          label = next;
          if (next && labelRef.current) labelRef.current.textContent = next;
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      // Fast direct update for the dot
      if (dotRef.current) {
        const dotScale = isHoveredRef.current || label ? 0 : 1;
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${dotScale})`;
      }

      readTarget(e.target as Element | null);
    };

    const onMouseDown = () => {
      isClickingRef.current = true;
      setIsClicking(true);
    };

    let recheck = 0;
    const onMouseUp = () => {
      isClickingRef.current = false;
      setIsClicking(false);
      // A click can change the label under a still pointer ("Copy" -> "Copied").
      window.clearTimeout(recheck);
      recheck = window.setTimeout(() => readTarget(document.elementFromPoint(mouseX, mouseY)), 80);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // Butter-smooth, tight follow loop, on the same ticker as every other animation.
    const render = () => {
      // 0.35 ease gives responsive, tight follow without lagging far behind
      const ease = 0.35;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      labelScale += ((label ? 1 : 0) - labelScale) * motionLayer.cursor.labelLerp;

      if (ringRef.current) {
        let ringScale = 1;
        if (label) {
          ringScale = 0;
        } else if (isClickingRef.current) {
          ringScale = 0.8;
        } else if (isHoveredRef.current) {
          ringScale = 1.5;
        }
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale})`;
      }

      if (labelRef.current) {
        const pressed = isClickingRef.current ? 0.9 : 1;
        labelRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${labelScale * pressed})`;
      }

      if (dotRef.current) {
        const dotScale = isHoveredRef.current || label ? 0 : (isClickingRef.current ? 0.7 : 1);
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${dotScale})`;
      }
    };

    gsap.ticker.add(render);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      gsap.ticker.remove(render);
      window.clearTimeout(recheck);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {/* Precision Core Dot (disappears smoothly when hovering buttons to prevent covering text) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-primary will-change-transform transition-[opacity] duration-150"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
          opacity: isHovered ? 0 : 1,
        }}
      />

      {/* Synchronized Halo Ring (scales smoothly centered directly on the cursor) */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border will-change-transform transition-[border-color,background-color] duration-200 ease-out flex items-center justify-center ${
          isHovered
            ? "border-accent bg-accent/15 backdrop-blur-[1px] shadow-sm shadow-accent/20"
            : "border-primary/40 bg-transparent"
        }`}
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
      />

      {/* Labelled disc ("View", "Drag", "Copy"); takes over from the ring. */}
      <div
        ref={labelRef}
        className="label fixed top-0 left-0 -ml-9 -mt-9 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-signal text-signal-fg will-change-transform"
        style={{
          transform: "translate3d(-100px, -100px, 0) scale(0)",
        }}
      />
    </div>
  );
}
