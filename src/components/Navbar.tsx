"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { flowBox, lockScroll, unlockScroll } from "@/lib/lenis";
import { setChapterMenuOpen, useChapterMenuOpen } from "@/lib/chapter-menu";
import { navigateTo } from "@/animations/curtain";
import { motionConfig } from "@/lib/animation-config";
import { motionLayer } from "@/lib/motion-config";

const navItems = portfolioData.navigation.filter((item) => item.id !== "home");
const { chapterMenu } = motionLayer.features;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const chapterMenuOpen = useChapterMenuOpen();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const { hideAfter, tolerance } = motionConfig.navbar;
    lastY.current = window.scrollY;

    const handleScroll = () => {
      // Hide on the way down, show on the way up.
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > tolerance) {
        setHidden(delta > 0 && y > hideAfter);
        lastY.current = y;
      }

      let current = "home";
      for (const item of portfolioData.navigation) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        // Pinned sections are moved out of place; their spacer keeps the real position.
        const rect = flowBox(el).getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          current = item.id;
          break;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    lockScroll("mobile-menu");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll("mobile-menu");
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Nav links cross the page behind the accent curtain (src/animations/curtain.ts).
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (mobileOpen) {
      // Released here, not in the effect above: the page has to be free to jump right away.
      unlockScroll("mobile-menu");
      setMobileOpen(false);
    }
    navigateTo(`#${id}`);
  };

  // The chapter menu grows out of wherever the button was pressed.
  const openMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setChapterMenuOpen(true, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper text-ink border-b-[3px] border-signal transition-transform duration-300 motion-reduce:transition-none ${
        hidden && !mobileOpen ? "-translate-y-full" : ""
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-stretch justify-between pl-4 sm:pl-6 lg:pl-8">
        <a
          href="#home"
          onClick={(e) => go(e, "home")}
          className="flex items-center gap-2 display text-xl sm:text-2xl tracking-wide hover:text-signal transition-colors"
        >
          <span className="bg-signal text-signal-fg px-1.5 leading-tight">NP</span>
          Norakpanha
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-stretch">
          {navItems.map((item, idx) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={active ? "true" : undefined}
                className={`label flex items-center gap-1.5 px-4 border-l-[3px] border-ink/15 transition-colors ${
                  active ? "bg-ink text-paper" : "hover:bg-signal hover:text-signal-fg"
                }`}
              >
                <span className={active ? "text-glitch-r" : "opacity-50"}>{String(idx + 1).padStart(2, "0")}</span>
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-stretch">
          <a
            href="#contact"
            onClick={(e) => go(e, "contact")}
            className="hidden sm:flex items-center gap-1.5 bg-signal px-5 label text-signal-fg border-l-[3px] border-ink hover:bg-ink hover:text-paper transition-colors"
          >
            Hire me
            <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
          </a>
          {chapterMenu ? (
            // Opens the full-screen chapter menu (src/components/motion/ChapterMenu.tsx) at every size.
            <button
              type="button"
              onClick={openMenu}
              className="flex w-14 items-center justify-center border-l-[3px] border-ink/15 hover:bg-signal hover:text-signal-fg focus-visible:outline-offset-[-3px]"
              aria-label="Open chapter menu"
              aria-haspopup="dialog"
              aria-expanded={chapterMenuOpen}
            >
              <Menu className="h-6 w-6" strokeWidth={3} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden flex w-14 items-center justify-center border-l-[3px] border-ink/15 hover:bg-signal hover:text-signal-fg"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="h-6 w-6" strokeWidth={3} /> : <Menu className="h-6 w-6" strokeWidth={3} />}
            </button>
          )}
        </div>
      </div>

      {/* The plain mobile panel, used only when the chapter menu is switched off. */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          data-lenis-prevent
          className="md:hidden fixed inset-x-0 top-[59px] sm:top-[67px] bottom-0 grid-paper text-ink overflow-y-auto p-4"
        >
          <ul className="space-y-3">
            {navItems.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  className={`flex items-center justify-between brut brut-shadow px-4 py-3 ${
                    activeSection === item.id ? "bg-signal text-signal-fg" : "bg-card"
                  }`}
                >
                  <span className="display text-4xl">{item.name}</span>
                  <span className="label">[{String(idx + 1).padStart(2, "0")}]</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={portfolioData.personal.socials.email} className="brut-btn bg-ink text-paper w-full mt-8">
            {portfolioData.personal.email}
          </a>
        </nav>
      )}
    </header>
  );
}
