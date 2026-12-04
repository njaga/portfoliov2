import { ArrowLeftIcon, ArrowUpRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";

import { addLocaleToPath, type Locale } from "@/lib/i18n";
import { getTranslatedProject } from "@/lib/translations";

import { PROJECTS } from "../data/projects";
import { ProjectVisual } from "./project-visual";

export function OfferPage({
  locale,
  title,
  intro,
  points,
  projectIds,
  backHref,
  backLabel,
  related,
}: {
  locale: Locale;
  title: string;
  intro: string;
  points: readonly string[];
  projectIds: string[];
  backHref: string;
  backLabel: string;
  related: { title: string; links: { href: string; label: string }[] };
}) {
  const href = (path: string) => addLocaleToPath(path, locale);
  const fr = locale === "fr";
  const projects = projectIds.flatMap((id) => {
    const project = PROJECTS.find((item) => item.id === id);
    return project ? [project] : [];
  });

  return (
    <article>
      <header className="portfolio-page-heading">
        <Link href={href(backHref)} className="portfolio-text-link">
          <ArrowLeftIcon size={16} aria-hidden="true" />
          {backLabel}
        </Link>
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className="portfolio-actions">
          <Link href={href("/contact")} className="portfolio-button">
            {fr ? "Discuter de mon projet" : "Discuss my project"}
            <ArrowUpRightIcon size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="portfolio-section">
        <div className="portfolio-section-heading">
          <h2>{fr ? "Ce que je peux réaliser" : "What I can build"}</h2>
        </div>
        <ul className="portfolio-service-grid">
          {points.map((point) => (
            <li
              key={point}
              className="portfolio-surface flex items-start gap-3"
            >
              <CheckIcon
                size={18}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="portfolio-section">
        <div className="portfolio-section-heading">
          <h2>{fr ? "Réalisations liées" : "Related projects"}</h2>
        </div>
        <div className="showcase-grid">
          {projects.map((project) => {
            const projectTitle =
              getTranslatedProject(project.id, locale)?.title || project.title;
            return (
              <Link
                key={project.id}
                href={href(`/projects/${project.id}`)}
                className="showcase-card"
              >
                <ProjectVisual project={project} title={projectTitle} />
                <div className="showcase-card-body">
                  <div className="showcase-card-heading">
                    <h3>{projectTitle}</h3>
                    <ArrowUpRightIcon size={18} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {related.links.length > 0 && (
        <section className="portfolio-section">
          <div className="portfolio-section-heading">
            <h2>{related.title}</h2>
          </div>
          <ul className="flex flex-wrap gap-2">
            {related.links.map(({ href: path, label }) => (
              <li key={path}>
                <Link
                  href={href(path)}
                  className="portfolio-button portfolio-button-secondary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
