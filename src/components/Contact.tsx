"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import SectionTone from "./motion/SectionTone";
import { portfolioData } from "@/data/portfolio";
import { gsap } from "@/lib/gsap";
import { motionConfig } from "@/lib/animation-config";

export default function Contact() {
  const { personal, contact } = portfolioData;
  const [copied, setCopied] = useState(false);
  const copyLabel = useRef<HTMLSpanElement>(null);

  // "Copied!" pops in. Skipped for reduced motion.
  const popCopied = () => {
    const el = copyLabel.current;
    if (!el || window.matchMedia(motionConfig.queries.reduce).matches) return;
    gsap.fromTo(
      el,
      { scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: motionConfig.contact.copiedDuration, ease: motionConfig.contact.copiedEase },
    );
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      popCopied();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = personal.socials.email;
    }
  };

  const channels = [
    {
      label: "LinkedIn",
      value: "in/cheam-norakpanha",
      href: personal.socials.linkedin,
      icon: <LinkedinIcon className="h-6 w-6" />,
      download: false,
    },
    {
      label: "GitHub",
      value: "@cheamnorakpanha",
      href: personal.socials.github,
      icon: <GithubIcon className="h-6 w-6" />,
      download: false,
    },
    {
      label: "Curriculum Vitae",
      value: "Download PDF",
      href: personal.resumeUrl,
      icon: <ArrowDown className="h-6 w-6" strokeWidth={3} />,
      download: true,
    },
  ];

  const facts = [
    { label: "Based in", value: contact.location },
    { label: "Timezone", value: "ICT · UTC+7" },
    { label: "Open to", value: "Data analyst & AI engineer roles" },
  ];

  return (
    <section id="contact" className="relative isolate grid-paper text-ink py-20 sm:py-28">
      <SectionTone tone="contact" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="Contact"
          title={contact.heading}
          highlight={contact.headingHighlight}
          aside={contact.description}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Email slab */}
          <Reveal from="left" className="relative lg:col-span-8 brut brut-shadow bg-signal text-signal-fg p-6 sm:p-8 flex flex-col justify-between gap-10 overflow-hidden">
            <span
              className="display absolute -right-4 -bottom-10 text-[14rem] sm:text-[18rem] leading-none opacity-10 select-none pointer-events-none"
              aria-hidden="true"
            >
              @
            </span>

            <p className="relative label flex items-center gap-2">
              <Mail className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              Fastest way to reach me
            </p>

            <div className="relative min-w-0">
              <p className="label opacity-70">Write to</p>
              <a
                href={personal.socials.email}
                data-contact-email
                className="display normal-case block mt-2 text-[clamp(1.75rem,5.2vw,3.75rem)] [overflow-wrap:anywhere] hover:underline decoration-[3px] underline-offset-8"
              >
                {personal.email}
              </a>
            </div>

            <div className="relative flex flex-wrap gap-4">
              <a href={personal.socials.email} className="brut-btn bg-ink text-paper">
                Send an email <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                data-cursor-label={copied ? "Copied" : "Copy"}
                className="brut-btn bg-card text-ink"
              >
                {copied ? <Check className="h-4 w-4" strokeWidth={3} /> : <Copy className="h-4 w-4" strokeWidth={3} />}
                <span ref={copyLabel} aria-live="polite" className="inline-block">
                  {copied ? "Copied!" : "Copy address"}
                </span>
              </button>
            </div>
          </Reveal>

          {/* Status card */}
          <Reveal from="right" delay={0.06} className="lg:col-span-4 brut brut-shadow bg-card flex flex-col">
            <div className="flex items-center justify-between bg-ink text-paper px-4 py-3">
              <h3 className="label">Status.log</h3>
              <span className="label flex items-center gap-2 text-signal-fg bg-signal px-2 py-0.5">
                <span className="blink h-2 w-2 bg-signal-fg" aria-hidden="true" />
                Online
              </span>
            </div>
            <p className="display text-4xl sm:text-5xl px-4 pt-6 pb-5">
              Open to <span className="text-signal">work</span>
            </p>
            <dl data-status-log className="mt-auto">
              {facts.map((fact) => (
                <div key={fact.label} className="border-t-[3px] border-ink px-4 py-3">
                  <dt className="label opacity-70">{fact.label}</dt>
                  <dd className="mt-1 font-semibold">
                    {/* Typed in character by character; screen readers get the plain text. */}
                    <span className="sr-only">{fact.value}</span>
                    <span aria-hidden="true" data-type>
                      {fact.value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Channels */}
        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {channels.map((c, idx) => (
            <li key={c.label}>
              <Reveal delay={idx * 0.05} className="h-full">
                <a
                  href={c.href}
                  download={c.download || undefined}
                  target={c.download ? undefined : "_blank"}
                  rel={c.download ? undefined : "noopener noreferrer"}
                  className="group flex h-full flex-col justify-between gap-10 brut brut-shadow brut-lift bg-card p-5 hover:bg-ink hover:text-paper"
                >
                  <span className="flex items-start justify-between">
                    <span className="brut bg-signal text-signal-fg p-2 group-hover:border-paper">{c.icon}</span>
                    <span className="label opacity-70">[{String(idx + 1).padStart(2, "0")}]</span>
                  </span>
                  <span>
                    <span className="display block text-3xl sm:text-4xl">{c.label}</span>
                    <span className="label mt-2 flex items-center gap-1.5">
                      {c.value}
                      {!c.download && <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                    </span>
                  </span>
                  {!c.download && <span className="sr-only">(opens in new tab)</span>}
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
