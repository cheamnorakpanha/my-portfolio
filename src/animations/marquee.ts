import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { selectAll, type Cleanup } from "./types";

/**
 * Takes over the CSS marquee strips ([data-marquee]) so their speed and direction
 * follow the scroll: faster while scrolling, reversed while scrolling up. Each strip
 * keeps the base speed from its CSS animation-duration and carries on from where the
 * CSS animation had got to. Strips that are off screen are not updated at all.
 */
export function marquee(): Cleanup {
  const { velocityBoost, maxBoost, smoothing } = motionConfig.marquee;
  const wrap = gsap.utils.wrap(-50, 0);

  const strips = selectAll("[data-marquee]").map((el) => {
    const style = getComputedStyle(el);
    const duration = parseFloat(style.animationDuration) || 30;
    const offset = new DOMMatrixReadOnly(style.transform === "none" ? undefined : style.transform).m41;
    const position = wrap((offset / (el.offsetWidth || 1)) * 100);
    el.style.animation = "none";
    gsap.set(el, { xPercent: position, force3D: true });
    return { el, position, speed: 50 / duration, visible: true, set: gsap.quickSetter(el, "xPercent") };
  });
  if (!strips.length) return;

  // Only strips that are on screen get moved.
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const strip = strips.find((s) => s.el.parentElement === entry.target);
      if (strip) strip.visible = entry.isIntersecting;
    }
  });
  for (const strip of strips) {
    if (strip.el.parentElement) observer.observe(strip.el.parentElement);
  }

  let lastY = window.scrollY;
  let direction = 1;
  let boost = 0;

  const tick = (_time: number, deltaMs: number) => {
    const y = window.scrollY;
    const velocity = y - lastY;
    lastY = y;
    if (Math.abs(velocity) > 0.5) direction = velocity > 0 ? 1 : -1;
    boost += (Math.min(Math.abs(velocity) * velocityBoost, maxBoost) - boost) * smoothing;

    const step = (deltaMs / 1000) * (1 + boost) * direction;
    for (const strip of strips) {
      if (!strip.visible) continue;
      strip.position = wrap(strip.position - strip.speed * step);
      strip.set(strip.position);
    }
  };

  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    observer.disconnect();
    for (const strip of strips) {
      gsap.set(strip.el, { clearProps: "transform" });
      strip.el.style.animation = "";
    }
  };
}
