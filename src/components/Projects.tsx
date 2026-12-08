"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import SectionHeader from "./SectionHeader";
import SectionTone from "./motion/SectionTone";
import ImageReveal from "./motion/ImageReveal";
import ProjectDetails, { AwardBadge } from "./ProjectDetails";
import { portfolioData, PROJECT_CATEGORIES, type ProjectCategory } from "@/data/portfolio";
import type { ProjectMedia } from "@/lib/project-media";
import { motionConfig } from "@/lib/animation-config";
import { PROJECTS_FILTERED } from "@/animations/projects";

const projects = portfolioData.projects;

type Filter = "All" | ProjectCategory;

const pad = (n: number) => String(n).padStart(2, "0");

/** Cover shown until a real one is added at public/projects/<id>/cover.*: the project's name as a poster. */
function CoverFallback({ title, projectType }: { title: string; projectType: string }) {
  return (
    <div className="absolute inset-0 grid-paper flex items-center justify-center p-6 pb-14 hscroll:pb-6" aria-hidden="true">
      <span className="label absolute left-[10%] top-3 border-2 border-ink bg-paper px-2 py-1">{projectType}</span>
      <span className="display -rotate-3 text-center text-[clamp(2.25rem,7vw,6.5rem)] text-ink rgb-split">
        {title.split(" ").map((word) => (
          <span key={word} className="block">
            {word}
          </span>
        ))}
      </span>
    </div>
  );
}

/*
  Layout note: classes prefixed `hscroll:` only apply when the section pins and scrolls
  sideways (see the variant in globals.css and src/animations/projects.ts). Everywhere
  else the cards keep their normal stacked grid.
*/
export default function Projects({ media }: { media: Record<string, ProjectMedia> }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const firstRender = useRef(true);

  // Filter tabs and their counts come straight from the project data; empty categories are left out.
  const filters = useMemo(() => {
    const tabs: { name: Filter; count: number }[] = [{ name: "All", count: projects.length }];
    for (const category of PROJECT_CATEGORIES) {
      const count = projects.filter((p) => p.categories.includes(category)).length;
      if (count > 0) tabs.push({ name: category, count });
    }
    return tabs;
  }, []);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const openIndex = visible.findIndex((p) => p.id === openId);
  const openProject = openIndex >= 0 ? visible[openIndex] : undefined;

  // Once the filter's layout transition has settled, let the scroll animation measure again.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const id = window.setTimeout(
      () => window.dispatchEvent(new Event(PROJECTS_FILTERED)),
      motionConfig.projects.filterSettle * 1000,
    );
    return () => window.clearTimeout(id);
  }, [filter]);

  return (
    <section id="projects" className="relative isolate grid-paper text-ink py-20 sm:py-28 border-b-[3px] border-ink">
      <SectionTone tone="projects" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="Selected work"
          title="Flagship"
          highlight="Projects"
          aside="Selected award-winning projects spanning AI engineering, institutional data intelligence, and full-stack software development, built to solve real-world challenges."
        />
      </div>

      {/* Pinned frame: one viewport tall while the cards travel sideways. */}
      <div
        data-projects-pin
        className="hscroll:flex hscroll:h-svh hscroll:flex-col hscroll:overflow-x-clip hscroll:pt-[76px] hscroll:pb-4"
      >
        {/* Filter */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-3 mb-10 hscroll:mb-4">
            {filters.map(({ name, count }) => {
              const active = name === filter;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(name)}
                  className={`brut-btn !px-3 !py-2 ${active ? "bg-ink text-paper" : "bg-card text-ink"}`}
                >
                  {name}
                  <span className={`px-1.5 ${active ? "bg-signal text-signal-fg" : "bg-ink text-paper"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 hscroll:mx-0 hscroll:max-w-none hscroll:min-h-0 hscroll:flex-1 hscroll:px-0">
          <ul
            data-projects-track
            className="grid gap-8 md:grid-cols-2 hscroll:flex hscroll:h-full hscroll:w-max hscroll:flex-nowrap hscroll:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((project, idx) => {
                const cover = media[project.id]?.cover;
                const alternate = media[project.id]?.gallery[1];
                return (
                  <motion.li
                    key={project.id}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="hscroll:h-full hscroll:w-[min(64rem,86vw)] hscroll:shrink-0"
                  >
                    <article data-project-card className="group h-full flex flex-col brut brut-shadow brut-lift bg-card">
                      {/* Window bar */}
                      <div className="flex items-center justify-between bg-ink text-paper px-4 py-2.5">
                        <span className="label">
                          <span className="text-glitch-r">#{pad(idx + 1)}</span> / {project.categories[0]}
                        </span>
                        <span className="flex gap-1.5" aria-hidden="true">
                          <span className="h-3 w-3 border-2 border-paper" />
                          <span className="h-3 w-3 border-2 border-paper" />
                          <span className="h-3 w-3 bg-signal border-2 border-paper" />
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col hscroll:grid hscroll:min-h-0 hscroll:grid-cols-2">
                        {/* Clicking the cover opens the details too (the button below is the keyboard route). */}
                        <div
                          data-cursor-label="View"
                          onClick={() => setOpenId(project.id)}
                          className="relative aspect-[16/9] border-b-[3px] border-ink overflow-hidden bg-ink hscroll:aspect-auto hscroll:h-full hscroll:border-b-0 hscroll:border-r-[3px]"
                        >
                          {/* Wider than its frame when pinned, so it can drift slower than the card. */}
                          <div
                            data-project-img
                            className={`absolute inset-0 hscroll:inset-x-[-8%] ${cover?.contain ? "bg-white" : ""}`}
                          >
                            {cover ? (
                              // Wipes open on first view; zooms a touch while the card is hovered.
                              <ImageReveal className="absolute inset-0">
                                <Image
                                  src={cover.src}
                                  alt={cover.alt}
                                  fill
                                  // Pinned, the frame is a tall panel, so a wide cover is scaled up to
                                  // fill its height and is drawn far wider than the frame itself.
                                  sizes="(min-width: 1280px) 1920px, (max-width: 768px) 100vw, 720px"
                                  className={`cover-zoom ${cover.contain ? "object-contain p-[14%]" : "object-cover"}`}
                                />
                                {/* A second image, if the project has one, irises in on hover. */}
                                {alternate && (
                                  <Image
                                    src={alternate.src}
                                    alt=""
                                    aria-hidden="true"
                                    fill
                                    sizes="(min-width: 1280px) 1920px, (max-width: 768px) 100vw, 720px"
                                    className={`cover-iris ${alternate.contain ? "bg-white object-contain p-[14%]" : "object-cover"}`}
                                  />
                                )}
                              </ImageReveal>
                            ) : (
                              <CoverFallback title={project.title} projectType={project.projectType} />
                            )}
                          </div>
                          <AwardBadge
                            project={project}
                            className={`absolute bottom-3 right-3 ${idx % 2 ? "rotate-2" : "-rotate-2"}`}
                          />
                        </div>

                        <div className="flex flex-1 flex-col p-5 sm:p-6 hscroll:p-5">
                          <p className="label text-signal">{project.subtitle}</p>
                          <h3 className="display mt-2 text-4xl sm:text-5xl hscroll:text-4xl">{project.title}</h3>
                          <p className="mt-4 text-sm sm:text-base hscroll:text-sm leading-relaxed text-muted-foreground">
                            {project.description}
                          </p>
                          <p className="label mt-4">
                            <span className="opacity-60">My role / </span>
                            {project.role}
                          </p>

                          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                            {project.cardTechnologies.map((tech) => (
                              <li key={tech} className="label border-2 border-ink px-2 py-1 bg-paper">
                                {tech}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-auto pt-6 flex flex-wrap gap-3">
                            <button
                              type="button"
                              aria-haspopup="dialog"
                              onClick={() => setOpenId(project.id)}
                              className="brut-btn bg-signal text-signal-fg flex-1"
                            >
                              Project details <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
                              <span className="sr-only">for {project.title}</span>
                            </button>
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="brut-btn bg-card text-ink"
                              >
                                Live demo <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
                                <span className="sr-only">for {project.title} (opens in new tab)</span>
                              </a>
                            )}
                            {project.sourceUrl && (
                              <a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="brut-btn bg-card text-ink"
                              >
                                <GithubIcon className="h-4 w-4" /> Source
                                <span className="sr-only">for {project.title} (opens in new tab)</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </div>
      </div>

      {/* More on GitHub */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-12 brut brut-shadow bg-ink text-paper p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="display text-3xl sm:text-4xl">
            More code lives on <span className="bg-paper text-signal px-2">GitHub</span>
          </p>
          <a
            href={portfolioData.personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="brut-btn bg-paper text-ink self-start sm:self-auto !border-paper"
          >
            <GithubIcon className="h-4 w-4" />
            @cheamnorakpanha
            <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
          </a>
        </div>
      </div>

      {openProject && (
        <ProjectDetails
          key={openProject.id}
          project={openProject}
          number={pad(openIndex + 1)}
          media={media[openProject.id]}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  );
}
