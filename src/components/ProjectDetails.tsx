"use client";

import React, { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";
import type { ProjectMedia } from "@/lib/project-media";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import DragRail from "./motion/DragRail";

interface ProjectDetailsProps {
  project: ProjectItem;
  /** Position in the list, already formatted ("01"). */
  number: string;
  media?: ProjectMedia;
  onClose: () => void;
}

/** Award chip in the project's medal colour. */
export function AwardBadge({ project, className = "" }: { project: ProjectItem; className?: string }) {
  const { award } = project;
  return (
    <span className={`award-badge award-${award.tier} brut label inline-flex items-center gap-1.5 px-2.5 py-1.5 ${className}`}>
      <span className="font-sans text-base leading-none" aria-hidden="true">
        {award.medal}
      </span>
      {award.place} – {award.course}
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h3 className="label inline-block bg-ink text-paper px-3 py-2">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/**
 * Full project write-up in a native modal <dialog>: the browser handles the focus trap,
 * Escape, and returning focus to the button that opened it. Mount it to open it; it
 * calls onClose when dismissed.
 */
export default function ProjectDetails({ project, number, media, onClose }: ProjectDetailsProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const gallery = media?.gallery ?? [];

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    // The page behind must not scroll while the dialog is open.
    lockScroll("project-dialog");
    return () => unlockScroll("project-dialog");
  }, []);

  const facts = [
    { label: "My role", value: project.role },
    { label: "Duration", value: project.duration },
    { label: "Institution", value: `${project.institution}, ${project.generation}` },
    { label: "Project type", value: project.projectType },
    { label: "Achievement", value: project.award.full },
  ];

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      data-lenis-prevent
      onClose={onClose}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="project-dialog m-auto w-[min(64rem,calc(100vw-1.5rem))] max-w-none max-h-[calc(100svh-1.5rem)] overflow-y-auto overscroll-contain bg-paper text-ink brut brut-shadow p-0"
    >
      {/* Window bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-ink text-paper pl-4">
        <span className="label py-2.5">
          <span className="text-glitch-r">#{number}</span> / {project.categories[0]}
        </span>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="flex h-11 w-11 items-center justify-center border-l-[3px] border-paper hover:bg-signal hover:text-signal-fg focus-visible:outline-offset-[-3px]"
          aria-label="Close project details"
        >
          <X className="h-5 w-5" strokeWidth={3} />
        </button>
      </div>

      <div className="grid-paper p-5 sm:p-8">
        <p className="label text-signal">{project.subtitle}</p>
        <h2 id={titleId} className="display mt-2 text-5xl sm:text-7xl rgb-split">
          {project.title}
        </h2>
        <AwardBadge project={project} className="mt-5" />
        <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed">{project.description}</p>

        {/* Facts */}
        {/* The 3px gaps show the ink background through, which draws the cell borders. */}
        <dl className="mt-8 grid gap-[3px] brut bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-card p-4 last:sm:col-span-2">
              <dt className="label opacity-70">{fact.label}</dt>
              <dd className="mt-1 font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {gallery.length > 0 && (
          <Section title="Gallery">
            {/* Drag or swipe through the screenshots once there is more than fits. */}
            <DragRail label={`${project.title} screenshots`}>
              {gallery.map((image) => (
                <li
                  key={image.src}
                  className={`relative aspect-[16/10] w-[min(30rem,80vw)] shrink-0 brut overflow-hidden ${image.contain ? "bg-white" : "bg-ink"}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 80vw, 640px"
                    className={image.contain ? "object-contain p-[12%]" : "object-cover"}
                  />
                </li>
              ))}
            </DragRail>
          </Section>
        )}

        {project.videoUrl && (
          <Section title="Demo video">
            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="brut-btn bg-card text-ink">
              Watch the demo <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </Section>
        )}

        <Section title="Overview">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">{project.overview}</p>
        </Section>

        <Section title="Problem">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">{project.problem}</p>
        </Section>

        <Section title="Objectives">
          <ol className="grid gap-3 sm:grid-cols-2">
            {project.objectives.map((objective, idx) => (
              <li key={objective} className="flex gap-3 brut bg-card p-4">
                <span className="display text-2xl text-signal">{String(idx + 1).padStart(2, "0")}</span>
                <span className="text-sm leading-relaxed">{objective}</span>
              </li>
            ))}
          </ol>
        </Section>

        {/* What I did, kept visibly apart from what the team built. */}
        <section className="mt-10 brut brut-shadow bg-signal text-signal-fg">
          <h3 className="flex items-center justify-between gap-3 border-b-[3px] border-ink px-4 py-3">
            <span className="label">My contributions</span>
            <span className="label">{project.role}</span>
          </h3>
          <ul className="grid gap-x-8 gap-y-2 p-4 sm:grid-cols-2">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-2 font-semibold">
                <span aria-hidden="true">✶</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <Section title="Platform features · built by the team">
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-sm leading-relaxed">
                <span className="text-signal" aria-hidden="true">
                  ■
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Technology stack · whole project">
          <ul className="brut bg-card">
            {project.stack.map((group) => (
              <li key={group.group} className="grid sm:grid-cols-12 border-t-[3px] border-ink first:border-t-0">
                <span className="sm:col-span-3 display text-xl px-4 py-3 sm:border-r-[3px] border-ink bg-paper">
                  {group.group}
                </span>
                <span className="sm:col-span-9 flex flex-wrap gap-2 px-4 py-3">
                  {group.items.map((item) => (
                    <span key={item} className="label border-2 border-ink px-2 py-1">
                      {item}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            This is the stack of the whole team project. My own part is listed under “My contributions”.
          </p>
        </Section>

        {(project.demoUrl || project.sourceUrl) && (
          <div className="mt-10 flex flex-wrap gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brut-btn bg-signal text-signal-fg"
              >
                Live demo <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
                <span className="sr-only">(opens in new tab)</span>
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brut-btn bg-card text-ink"
              >
                <GithubIcon className="h-4 w-4" /> Source code
                <span className="sr-only">(opens in new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
