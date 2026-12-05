import { existsSync } from "node:fs";
import path from "node:path";
import { portfolioData } from "@/data/portfolio";

/**
 * Server-only: works out which project images actually exist in public/projects/.
 *
 * Each project lists the images it may have (`media` in src/data/portfolio.ts). At build
 * time this looks for public/projects/<project id>/<file>.<ext> and returns only the ones
 * it finds, so a missing image never turns into a broken reference. Add a file with the
 * right name and it shows up on the next build; nothing else needs editing.
 */

export interface ProjectImage {
  src: string;
  alt: string;
  /** True for an SVG (a logo): shown whole with padding instead of cropped to fill the frame. */
  contain?: boolean;
}

export interface ProjectMedia {
  /** The cover image, if public/projects/<id>/cover.* exists. */
  cover?: ProjectImage;
  /** Every image that exists, cover first. */
  gallery: ProjectImage[];
}

const EXTENSIONS = ["webp", "avif", "png", "jpg", "jpeg", "svg"];

export function getProjectMedia(): Record<string, ProjectMedia> {
  const root = path.join(process.cwd(), "public", "projects");
  const result: Record<string, ProjectMedia> = {};

  for (const project of portfolioData.projects) {
    const gallery: ProjectImage[] = [];
    let cover: ProjectImage | undefined;

    project.media.forEach((slot, idx) => {
      const ext = EXTENSIONS.find((e) => existsSync(path.join(root, project.id, `${slot.file}.${e}`)));
      if (!ext) return;
      const image: ProjectImage = { src: `/projects/${project.id}/${slot.file}.${ext}`, alt: slot.alt };
      if (ext === "svg") image.contain = true;
      gallery.push(image);
      if (idx === 0) cover = image;
    });

    result[project.id] = { cover, gallery };
  }

  return result;
}
