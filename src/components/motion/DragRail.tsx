"use client";

import React, { useRef, useState } from "react";
import { gsap, Draggable, useGSAP } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";

interface DragRailProps {
  /** Names the rail for assistive tech, e.g. "Education". */
  label: string;
  /** The items, as <li> elements. Give each a fixed width and `shrink-0`. */
  children: React.ReactNode;
  className?: string;
}

interface RailApi {
  step: (direction: 1 | -1) => void;
  reveal: (target: HTMLElement) => void;
}

const cfg = motionLayer.rail;

/**
 * A horizontal row that can be dragged or swiped, with inertia, hard ends and a snap to
 * the nearest item. Arrow keys step through it when it (or anything inside it) has
 * focus, and tabbing to an item that is off to the side brings it into view.
 *
 * Until the script runs, and whenever dragging is switched off, it is an ordinary
 * horizontally scrolling row. If everything fits, it is not draggable at all.
 */
export default function DragRail({ label, children, className = "" }: DragRailProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const api = useRef<RailApi | null>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const [used, setUsed] = useState(false);

  useGSAP(
    () => {
      const view = viewport.current;
      const el = track.current;
      if (!view || !el || !motionLayer.features.drag) return;

      const reduce = window.matchMedia(motionConfig.queries.reduce).matches;
      let minX = 0;
      let inner = 0;
      let points: number[] = [0];

      const nearest = (x: number) =>
        points.reduce((best, point) => (Math.abs(point - x) < Math.abs(best - x) ? point : best), points[0]);
      const currentX = () => Number(gsap.getProperty(el, "x")) || 0;

      const [draggable] = Draggable.create(el, {
        type: "x",
        inertia: true,
        edgeResistance: cfg.edgeResistance,
        minimumMovement: cfg.minimumMovement,
        bounds: { minX: 0, maxX: 0 },
        snap: { x: nearest },
        cursor: "grab",
        activeCursor: "grabbing",
        onDragStart: () => setUsed(true),
      });

      const moveTo = (x: number) =>
        gsap.to(el, {
          x,
          duration: reduce ? 0 : cfg.snapDuration,
          ease: cfg.ease,
          overwrite: true,
          onComplete: () => draggable.update(),
        });

      const measure = () => {
        const style = getComputedStyle(view);
        inner = view.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        minX = Math.min(inner - el.offsetWidth, 0);
        // One stop per item, each as far as the row can actually travel.
        points = Array.from(el.children, (child) => Math.max(-(child as HTMLElement).offsetLeft, minX));
        if (!points.length) points = [0];

        const overflowing = minX < -1;
        setCanDrag(overflowing);
        draggable.applyBounds({ minX, maxX: 0 });
        if (overflowing) {
          draggable.enable();
          if (currentX() < minX) gsap.set(el, { x: minX });
        } else {
          draggable.disable();
          gsap.set(el, { x: 0 });
        }
        draggable.update();
      };

      api.current = {
        step: (direction) => {
          const stops = Array.from(new Set(points)).sort((a, b) => b - a);
          const at = stops.indexOf(nearest(currentX()));
          moveTo(stops[gsap.utils.clamp(0, stops.length - 1, at + direction)]);
        },
        reveal: (target) => {
          const item = Array.from(el.children).find((child) => child.contains(target)) as HTMLElement | undefined;
          if (!item) return;
          const left = item.offsetLeft + currentX();
          if (left < 0 || left + item.offsetWidth > inner) moveTo(Math.max(-item.offsetLeft, minX));
        },
      };

      // From here on the row is moved by its transform, not by native scrolling.
      view.scrollLeft = 0;
      setEnhanced(true);
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(view);
      observer.observe(el);

      return () => {
        observer.disconnect();
        draggable.kill();
        api.current = null;
        gsap.set(el, { clearProps: "transform" });
      };
    },
    { scope: viewport },
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!canDrag || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault();
    setUsed(true);
    api.current?.step(e.key === "ArrowRight" ? 1 : -1);
  };

  const onFocus = (e: React.FocusEvent) => {
    if (e.target === viewport.current) return;
    setUsed(true);
    api.current?.reveal(e.target as HTMLElement);
  };

  return (
    <div className={className}>
      <div
        ref={viewport}
        role="group"
        aria-label={label}
        tabIndex={canDrag ? 0 : undefined}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        data-cursor-label={canDrag ? "Drag" : undefined}
        // The padding keeps card fringes and hover lifts from being cut off at the edges.
        className={`-mx-3 -my-3 px-3 py-3 ${enhanced ? "overflow-x-clip" : "overflow-x-auto"}`}
      >
        <ul ref={track} data-rail-track className="relative flex w-max gap-6">
          {children}
        </ul>
      </div>

      {canDrag && (
        <p
          className={`label mt-5 flex items-center justify-end gap-2 transition-opacity duration-500 motion-reduce:transition-none ${
            used ? "opacity-0" : "opacity-70"
          }`}
        >
          <span aria-hidden="true">←</span>
          Drag, swipe or use the arrow keys
          <span aria-hidden="true">→</span>
        </p>
      )}
    </div>
  );
}
