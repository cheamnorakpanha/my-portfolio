"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import { getChapterMenuOrigin, setChapterMenuOpen, useChapterMenuOpen } from "@/lib/chapter-menu";
import { navigateTo } from "@/animations/curtain";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";
import { portfolioData } from "@/data/portfolio";

const { chapters, menu: cfg } = motionLayer;

/** Full-screen chapter menu. Opened from the navbar button (src/lib/chapter-menu.ts). */
export default function ChapterMenu() {
  const open = useChapterMenuOpen();
  // Mounted only while open, so opening is simply "mount, then showModal()".
  return open ? <MenuDialog /> : null;
}

/**
 * A native modal <dialog>: the browser traps focus inside it, closes it on Escape and
 * returns focus to the menu button afterwards. It grows out of that button, the chapter
 * names rise into place, and choosing one sends the curtain across before the jump.
 */
function MenuDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const [preview, setPreview] = useState(0);
  const { personal } = portfolioData;

  useGSAP(
    () => {
      const el = dialog.current;
      if (!el) return;
      if (!el.open) el.showModal();
      lockScroll("chapter-menu");

      if (!window.matchMedia(motionConfig.queries.reduce).matches) {
        const desktop = window.matchMedia(motionConfig.queries.tabletUp).matches;
        const { x, y } = getChapterMenuOrigin();
        // Desktop: a circle opening from the button. Mobile: a shorter curtain from the top.
        const from = desktop ? `circle(0% at ${x}px ${y}px)` : "inset(0% 0% 100% 0%)";
        const to = desktop ? `circle(150% at ${x}px ${y}px)` : "inset(0% 0% 0% 0%)";

        gsap
          .timeline()
          .fromTo(
            el,
            { clipPath: from },
            {
              clipPath: to,
              duration: desktop ? cfg.openDuration : cfg.mobileOpenDuration,
              ease: cfg.ease,
              clearProps: "clipPath",
            },
          )
          .fromTo(
            "[data-menu-item]",
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: cfg.itemDuration,
              ease: cfg.itemEase,
              stagger: desktop ? cfg.itemStagger : 0,
              clearProps: "transform",
            },
            desktop ? 0.2 : 0.1,
          );
      }

      return () => unlockScroll("chapter-menu");
    },
    { scope: dialog },
  );

  const finish = () => {
    dialog.current?.close();
    // Released here, not on unmount: the page has to be free to jump right away.
    unlockScroll("chapter-menu");
    setChapterMenuOpen(false);
  };

  const requestClose = () => {
    const el = dialog.current;
    if (!el || closing.current) return;
    closing.current = true;
    if (window.matchMedia(motionConfig.queries.reduce).matches) return finish();
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { clipPath: "inset(0% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 100% 0%)", duration: cfg.closeDuration, ease: cfg.ease, onComplete: finish },
    );
  };

  const go = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    if (closing.current) return;
    // The bar inside the menu covers the screen, then the page curtain takes over.
    closing.current = navigateTo(hash, { cover: bar.current, onCovered: finish });
  };

  const shown = chapters[preview];

  return (
    <dialog
      ref={dialog}
      aria-label="Chapters"
      data-lenis-prevent
      onClose={() => setChapterMenuOpen(false)}
      onCancel={(e) => {
        // Escape: play the closing animation instead of vanishing.
        e.preventDefault();
        requestClose();
      }}
      className="chapter-menu fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-y-auto overscroll-contain grid-paper p-0 text-ink"
    >
      <div className="flex min-h-full flex-col">
        <div className="flex h-14 shrink-0 items-stretch justify-between border-b-[3px] border-signal pl-4 sm:h-16 sm:pl-6 lg:pl-8">
          <p className="label flex items-center gap-2">
            <span className="bg-signal px-1.5 text-signal-fg">{String(chapters.length).padStart(2, "0")}</span>
            Chapters
          </p>
          <button
            type="button"
            onClick={requestClose}
            className="flex w-14 items-center justify-center border-l-[3px] border-ink/15 hover:bg-signal hover:text-signal-fg focus-visible:outline-offset-[-3px]"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" strokeWidth={3} />
          </button>
        </div>

        <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
          <nav aria-label="Chapters" className="lg:col-span-8">
            <ol className="chapter-menu-list">
              {chapters.map((chapter, idx) => (
                <li key={chapter.id} className="overflow-hidden">
                  <a
                    data-menu-item
                    href={`#${chapter.id}`}
                    onClick={(e) => go(e, `#${chapter.id}`)}
                    onMouseEnter={() => setPreview(idx)}
                    onFocus={() => setPreview(idx)}
                    style={{ "--accent": chapter.accent } as React.CSSProperties}
                    className="display flex items-baseline gap-3 py-1 text-[clamp(2.75rem,min(12vw,13svh),7.5rem)] focus-visible:outline-offset-[-3px] sm:gap-5"
                  >
                    <span className="label text-glitch-r">{chapter.number}</span>
                    {chapter.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Preview of the chapter under the pointer. Decorative, so hidden from assistive tech. */}
          <div aria-hidden="true" className="hidden lg:col-span-4 lg:block">
            <div key={shown.id} className="chapter-menu-preview brut brut-shadow bg-card">
              <p className="label flex items-center justify-between bg-ink px-4 py-3 text-paper">
                <span>Chapter</span>
                <span>
                  {shown.number} / {String(chapters.length).padStart(2, "0")}
                </span>
              </p>
              <p className="display px-4 pt-6 text-[clamp(8rem,16vw,13rem)] leading-[0.8]" style={{ color: shown.accent }}>
                {shown.number}
              </p>
              <p className="display px-4 pt-3 text-4xl">{shown.title}</p>
              <p className="label px-4 pb-5 pt-3 opacity-70">{shown.note}</p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t-[3px] border-ink/15 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" onClick={(e) => go(e, "#home")} className="label hover:text-signal">
            <span className="text-glitch-r">00</span> Back to top
          </a>
          <a href={personal.socials.email} className="label flex items-center gap-1.5 hover:text-signal">
            {personal.email}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Covering half of the curtain (src/animations/curtain.ts). */}
      <div
        ref={bar}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-signal"
        style={{ visibility: "hidden" }}
      />
    </dialog>
  );
}
