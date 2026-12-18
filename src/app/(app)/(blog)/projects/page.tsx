"use client";

import {
  ArrowUpRightIcon,
  Globe2Icon,
  Layers3Icon,
  SearchIcon,
  WorkflowIcon,
  XIcon,
} from "lucide-react";
import { useState } from "react";

import Link from "@/components/localized-link";
import { ProjectVisual } from "@/features/profile/components/project-visual";
import { PROJECTS } from "@/features/profile/data/projects";
import { useTranslation } from "@/hooks/use-translation";
import { getTranslatedProject } from "@/lib/translations";

const platforms = new Set([
  "payor",
  "kamit-fleet",
  "kamit-field",
  "kamit-immo",
  "kamit-sales",
  "kamit-core",
  "kamit-prevention",
  "kumba-media",
  "kumba-annuaire",
  "kumba-jobs",
  "kumba-marches",
  "kumba-intelligence",
  "teranga-deals",
  "sensouq",
  "qr-delices",
  "yoonu",
  "liggeey",
  "one-safe",
  "ohkas-onesafe",
  "onesafe-ohkas",
  "sentol221",
  "senegal-commerce",
]);

const apps = new Set([
  "pi-carnet",
  "mtech-erp",
  "jotali-app",
  "cooperative-police-platform",
  "prosen-facturation",
  "kinsiba-app",
  "gainde",
  "noflay",
  "happy-avantages-app",
  "mbt-services-super-app",
  "kamit-fleet-mobile",
  "kamit-field-mobile",
  "logiciel-facturation-mtech-plus",
  "sunu-ride",
]);

const categories = [
  {
    id: "platform",
    labels: { fr: "Plateformes & SaaS", en: "Platforms & SaaS" },
    icon: Layers3Icon,
  },
  {
    id: "business",
    labels: { fr: "Applications métiers", en: "Business apps" },
    icon: WorkflowIcon,
  },
  {
    id: "presence",
    labels: { fr: "Sites web & design", en: "Websites & design" },
    icon: Globe2Icon,
  },
] as const;

type Category = "all" | (typeof categories)[number]["id"];

function categoryFor(id: string): Exclude<Category, "all"> {
  if (platforms.has(id)) return "platform";
  if (apps.has(id)) return "business";
  return "presence";
}

function searchable(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export default function Page() {
  const { locale, t } = useTranslation();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const fr = locale === "fr";
  const searchTerms = searchable(query.trim()).split(/\s+/);

  const results = PROJECTS.map((project) => {
    const translation = getTranslatedProject(project.id, locale);
    return {
      project,
      group: categoryFor(project.id),
      title: translation?.title || project.title,
      description: translation?.description || project.description || "",
    };
  }).filter(({ project, group, title, description }) => {
    const text = searchable(
      [title, project.title, project.id, description, ...project.skills].join(
        " "
      )
    );
    return (
      (category === "all" || category === group) &&
      searchTerms.every((term) => text.includes(term))
    );
  });

  return (
    <>
      <header className="showcase-intro">
        <h1>{fr ? "Réalisations" : "Projects"}</h1>
        <p>
          {fr
            ? "Interfaces, sites web et logiciels développés pour mes clients, avec Kamit ou à titre personnel."
            : "Interfaces, websites and software built for clients, with Kamit or as personal projects."}
        </p>
      </header>

      <div className="showcase-controls">
        <div
          className="showcase-filters"
          role="group"
          aria-label={fr ? "Types de réalisation" : "Project categories"}
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
            {fr ? "Tous les projets" : "All projects"}
          </button>
          {categories.map(({ id, labels, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
            >
              <Icon size={16} aria-hidden="true" />
              {labels[locale]}
            </button>
          ))}
        </div>
        <div className="showcase-search">
          <SearchIcon size={18} aria-hidden="true" />
          <input
            aria-label={fr ? "Rechercher un projet" : "Search projects"}
            placeholder={fr ? "Rechercher un projet…" : "Search projects…"}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label={fr ? "Effacer la recherche" : "Clear search"}
              onClick={() => setQuery("")}
            >
              <XIcon size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p role="status" className="my-5 text-sm text-muted-foreground">
        {results.length}{" "}
        {fr
          ? results.length === 1
            ? "réalisation"
            : "réalisations"
          : results.length === 1
            ? "project"
            : "projects"}
      </p>

      {results.length === 0 && (
        <div className="portfolio-surface space-y-4">
          <p>
            {fr
              ? "Aucun projet ne correspond à cette recherche."
              : "No projects match this search."}
          </p>
          <button
            type="button"
            className="portfolio-button portfolio-button-secondary"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            {fr ? "Afficher tous les projets" : "Show all projects"}
          </button>
        </div>
      )}

      {categories.map(({ id, labels }) => {
        const group = results.filter((item) => item.group === id);
        if (!group.length) return null;
        return (
          <section
            key={id}
            id={`projects-${id}`}
            className="showcase-group scroll-mt-44"
          >
            <h2>{labels[locale]}</h2>
            <div className="showcase-grid">
              {group.map(({ project, title, description }) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="showcase-card group"
                >
                  <ProjectVisual project={project} title={title} />
                  <div className="showcase-card-body">
                    <div className="showcase-card-heading">
                      <h3>{title}</h3>
                      <ArrowUpRightIcon size={19} aria-hidden="true" />
                    </div>
                    {description && (
                      <p className="line-clamp-2">
                        {description.split(/\r?\n/, 1)[0]}
                      </p>
                    )}
                    <span className="showcase-year">{project.time}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="portfolio-page-heading mb-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          {t.projects.haveProject}
        </h2>
        <div className="portfolio-actions">
          <Link href="/contact" className="portfolio-button">
            {t.projects.startProject}
            <ArrowUpRightIcon size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
