"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Maximize2Icon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import type { Locale } from "@/lib/i18n";

import { getProjectImages } from "../data/project-visuals";
import type { Project } from "../types/projects";
import { ProjectVisual } from "./project-visual";

export function ProjectGallery({
  project,
  title,
  locale,
}: {
  project: Project;
  title: string;
  locale: Locale;
}) {
  const gallery = getProjectImages(project);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const fr = locale === "fr";

  if (!gallery.length)
    return <ProjectVisual project={project} title={title} large />;

  const move = (direction: number) => {
    setIndex(
      (current) => (current + direction + gallery.length) % gallery.length
    );
  };

  return (
    <>
      <button
        type="button"
        className="showcase-gallery-trigger group"
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        <ProjectVisual project={project} title={title} large priority />
        <span className="showcase-gallery-action">
          <Maximize2Icon size={16} aria-hidden="true" />
          {fr ? "Agrandir les captures" : "Enlarge screenshots"}
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={fr ? `Captures de ${title}` : `Screenshots of ${title}`}
        className="showcase-dialog"
        onKeyDown={(event) => {
          if (gallery.length > 1 && event.key === "ArrowLeft") move(-1);
          if (gallery.length > 1 && event.key === "ArrowRight") move(1);
        }}
      >
        <div className="flex items-center justify-between gap-3 p-3 sm:p-4">
          <p className="min-w-0 truncate text-sm font-semibold">{title}</p>
          <button
            type="button"
            className="portfolio-button portfolio-button-secondary"
            onClick={() => dialog.current?.close()}
            aria-label={fr ? "Fermer" : "Close"}
          >
            <XIcon size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="relative h-[min(66vh,48rem)]">
          <Image
            src={gallery[index]}
            alt={`${title} — ${index + 1} / ${gallery.length}`}
            fill
            sizes="(min-width: 1200px) 1080px, 90vw"
            className="object-contain p-3"
          />
        </div>
        {gallery.length > 1 && (
          <div className="flex items-center justify-center gap-4 p-3">
            <button
              type="button"
              className="portfolio-button portfolio-button-secondary"
              onClick={() => move(-1)}
              aria-label={fr ? "Image précédente" : "Previous image"}
            >
              <ChevronLeftIcon size={18} aria-hidden="true" />
            </button>
            <span className="text-sm text-muted-foreground" aria-live="polite">
              {index + 1} / {gallery.length}
            </span>
            <button
              type="button"
              className="portfolio-button portfolio-button-secondary"
              onClick={() => move(1)}
              aria-label={fr ? "Image suivante" : "Next image"}
            >
              <ChevronRightIcon size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
