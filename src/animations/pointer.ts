import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import type { Cleanup, MotionConditions } from "./types";

/**
 * Mouse-only hover effects, delegated from the document so cards added later (the
 * project filter) are covered too: cards (.brut-lift) tilt and lift towards the
 * pointer, buttons (.brut-btn) are pulled a few pixels towards it.
 */
export function pointerEffects(c: MotionConditions): Cleanup {
  if (!c.finePointer) return;
  const { tilt, magnetic } = motionConfig;
  const clamp = gsap.utils.clamp(-magnetic.max, magnetic.max);

  let card: HTMLElement | null = null;
  let button: HTMLElement | null = null;

  const releaseCard = (el: HTMLElement) =>
    gsap.to(el, { rotationX: 0, rotationY: 0, y: 0, duration: tilt.duration, ease: "power2.out", overwrite: "auto" });
  const releaseButton = (el: HTMLElement) =>
    gsap.to(el, { x: 0, y: 0, duration: magnetic.duration, ease: "power2.out", overwrite: "auto" });

  const onMove = (e: PointerEvent) => {
    const target = e.target instanceof Element ? e.target : null;

    const nextCard = target?.closest<HTMLElement>(".brut-lift") ?? null;
    if (nextCard !== card) {
      if (card) releaseCard(card);
      card = nextCard;
    }
    if (card) {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotationY: px * tilt.max * 2,
        rotationX: -py * tilt.max * 2,
        y: tilt.lift,
        transformPerspective: tilt.perspective,
        duration: tilt.duration,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    const nextButton = target?.closest<HTMLElement>(".brut-btn") ?? null;
    if (nextButton !== button) {
      if (button) releaseButton(button);
      button = nextButton;
    }
    if (button) {
      const rect = button.getBoundingClientRect();
      gsap.to(button, {
        x: clamp((e.clientX - (rect.left + rect.width / 2)) * magnetic.strength),
        y: clamp((e.clientY - (rect.top + rect.height / 2)) * magnetic.strength),
        duration: magnetic.duration,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const onLeave = () => {
    if (card) releaseCard(card);
    if (button) releaseButton(button);
    card = null;
    button = null;
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  return () => {
    document.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    if (card) gsap.set(card, { clearProps: "transform" });
    if (button) gsap.set(button, { clearProps: "transform" });
  };
}
