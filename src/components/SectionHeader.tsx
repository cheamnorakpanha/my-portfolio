import React from "react";
import Reveal from "./Reveal";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  highlight?: React.ReactNode;
  aside?: React.ReactNode;
}

/**
 * Grunge section opener: a typewritten index tag, a worn oversized headline
 * whose last line sits in a glitching acid block, and an optional taped-on aside.
 * The tag scrambles into place on enter (scrambleLabels in src/animations/transitions.ts);
 * screen readers get the plain text.
 */
export default function SectionHeader({ index, label, title, highlight, aside }: SectionHeaderProps) {
  return (
    <header data-chapter-intro className="relative mb-12 sm:mb-16">
      {/* Giant chapter number behind the header; wipes in once (src/animations/chapters.ts). */}
      <span
        data-chapter-number
        aria-hidden="true"
        className="chapter-number display pointer-events-none absolute right-0 -top-6 -z-[5] select-none text-[clamp(7rem,24vw,20rem)] leading-none"
      >
        {index}
      </span>

      <div className="flex items-stretch brut bg-ink text-paper w-fit -rotate-1">
        <span className="label px-3 py-2 bg-signal text-signal-fg border-r-[3px] border-ink">
          <span className="sr-only">[{index}]</span>
          <span aria-hidden="true" data-scramble>{`[${index}]`}</span>
        </span>
        <span className="label px-3 py-2">
          <span className="sr-only">{label}</span>
          <span aria-hidden="true" data-scramble>{label}</span>
        </span>
      </div>

      <div className="mt-6 sm:mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal from="left" className="lg:col-span-8">
          <h2 className="display text-[clamp(3.25rem,10vw,8rem)] text-ink">
            {/*
              Each line rises out of its mask as the chapter enters, inside the slide that
              Reveal already does. The text itself is untouched, so it still reads as one heading.
            */}
            <span data-chapter-mask className="block">
              <span data-chapter-line className="block distress rgb-split">
                {title}
              </span>
            </span>
            {highlight && (
              <span data-chapter-mask className="mt-2 block">
                <span data-chapter-line className="inline-block">
                  <span
                    className="glitch inline-block bg-signal text-signal-fg px-3 pt-2 pb-1 brut-shadow -rotate-1"
                    data-text={typeof highlight === "string" ? highlight : undefined}
                  >
                    {highlight}
                  </span>
                </span>
              </span>
            )}
          </h2>
        </Reveal>
        {aside && (
          <Reveal from="right" delay={0.08} className="lg:col-span-4">
            <div className="relative">
              <span className="tape -top-3 right-6 rotate-2" aria-hidden="true" />
              <div className="brut bg-card p-5 pt-6 text-base leading-relaxed text-ink brut-shadow">{aside}</div>
            </div>
          </Reveal>
        )}
      </div>
    </header>
  );
}
