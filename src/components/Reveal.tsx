"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { motionConfig } from "@/lib/animation-config";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  /** Side the content enters from. */
  from?: "up" | "left" | "right";
}

/**
 * Slides content in once as it scrolls into view, from below or from either side.
 * With reduced motion it only fades. Timings: motionConfig.reveal.
 */
export default function Reveal({ children, className, delay = 0, as = "div", from = "up" }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;
  const { distanceX, distanceY, duration, ease, viewportMargin } = motionConfig.reveal;

  const offset = reduce
    ? {}
    : from === "left"
      ? { x: -distanceX }
      : from === "right"
        ? { x: distanceX }
        : { y: distanceY };

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </Component>
  );
}
