import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";
import { select, selectAll, type Cleanup } from "./types";

/** Contact: the email wipes in large, and the Status.log values type in line by line. */
export function contact(): Cleanup {
  const cfg = motionConfig.contact;

  const email = select("[data-contact-email]");
  if (email) {
    gsap.fromTo(
      email,
      { clipPath: "inset(0% 100% 0% 0%)", scale: cfg.emailScale, transformOrigin: "0% 50%" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: cfg.emailDuration,
        ease: cfg.emailEase,
        clearProps: "clipPath,transform",
        scrollTrigger: { trigger: email, start: "top 88%", once: true },
      },
    );
  }

  // Typing: each character is its own span so nothing reflows while it types.
  const status = select("[data-status-log]");
  const lines = status ? selectAll("[data-type]", status) : [];
  const originals = lines.map((line) => line.textContent ?? "");

  if (status && lines.length) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: status, start: "top 80%", once: true } });
    lines.forEach((line, idx) => {
      line.textContent = "";
      const chars = Array.from(originals[idx], (ch) => {
        const span = document.createElement("span");
        span.textContent = ch;
        span.style.opacity = "0";
        line.appendChild(span);
        return span;
      });
      tl.to(chars, { opacity: 1, duration: 0.01, ease: "none", stagger: cfg.typeSpeed }, idx ? `>+=${cfg.typeLineGap}` : 0);
    });
  }

  return () => {
    lines.forEach((line, idx) => {
      line.textContent = originals[idx];
    });
  };
}
