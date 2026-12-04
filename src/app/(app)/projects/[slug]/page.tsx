"use client";

import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  SmartphoneIcon,
} from "lucide-react";
import { notFound } from "next/navigation";
import React from "react";

import Link from "@/components/localized-link";
import { MarkdownClient } from "@/components/markdown";
import { Tag } from "@/components/ui/tag";
import { Prose } from "@/components/ui/typography";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/profile/components/panel";
import { ProjectGallery } from "@/features/profile/components/project-gallery";
import { PROJECTS, vigilusProjectIds } from "@/features/profile/data/projects";
import { sectors } from "@/features/profile/data/sectors";
import type { Project } from "@/features/profile/types/projects";
import { useTranslation } from "@/hooks/use-translation";
import { defaultLocale, getTranslations } from "@/lib/i18n";
import { getTranslatedProject } from "@/lib/translations";
import { cn } from "@/lib/utils";

function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.id === slug);
}

function findNeighbourProjects(slug: string) {
  const idx = PROJECTS.findIndex((p) => p.id === slug);
  return {
    previous: idx > 0 ? PROJECTS[idx - 1] : null,
    next: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null,
  };
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-8 w-full border-x border-edge",
        "before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]",
        "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-edge)]/56",
        className
      )}
    />
  );
}

export default function ProjectDetailPage({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(params);
  const { t, locale, mounted } = useTranslation();

  const project = getProjectBySlug(slug);
  if (!project) return notFound();
  const { previous, next } = findNeighbourProjects(slug);

  const translations = mounted ? t : getTranslations(defaultLocale);
  const currentLocale = mounted ? locale : defaultLocale;
  const projectTranslation =
    mounted || slug === "mbt-services-super-app"
      ? getTranslatedProject(slug, currentLocale)
      : null;

  const projectTitle = projectTranslation?.title || project.title;
  const projectDescription =
    projectTranslation?.description || project.description;

  const previousTranslation =
    previous && mounted
      ? getTranslatedProject(previous.id, currentLocale)
      : null;
  const nextTranslation =
    next && mounted ? getTranslatedProject(next.id, currentLocale) : null;

  const storeLinks = [
    { href: project.appStores?.ios, label: "App Store (iOS)" },
    { href: project.appStores?.android, label: "Google Play (Android)" },
  ].filter(({ href }) => Boolean(href));

  const projectSectors = sectors.filter(({ projects }) => projects.includes(slug));
  const previousTitle = previousTranslation?.title || previous?.title || "";
  const nextTitle = nextTranslation?.title || next?.title || "";

  return (
    <div className="portfolio-shell space-y-4 pb-10">
      <header className="showcase-intro showcase-detail-intro">
        <Link href="/projects" className="portfolio-text-link">
          <ArrowLeftIcon size={16} aria-hidden="true" />
          {currentLocale === "fr" ? "Toutes les réalisations" : "All projects"}
        </Link>
        <h1>{projectTitle}</h1>
        <p>
          {project.time}
          {project.skills.includes("Client Project") &&
            ` · ${translations.common.clientProject}`}
          {project.skills.includes("Company Project") &&
            ` · ${translations.common.companyProject}`}
          {project.status === "in-development" &&
            ` · ${translations.common.inDevelopment}`}
          {project.status === "standby" && ` · ${translations.common.standby}`}
          {project.status === "coming-soon" &&
            ` · ${translations.common.comingSoon}`}
        </p>
        {project.id === "mbt-services-super-app" && (
          <p>
            {currentLocale === "fr"
              ? "Systèmes métier, backend, infrastructure et site web développés par Ndiaga Ndiaye chez Kamit."
              : "Business workflows, backend, infrastructure and website built by Ndiaga Ndiaye at Kamit."}
          </p>
        )}
        {storeLinks.length > 0 && (
          <nav
            aria-label={
              currentLocale === "fr" ? "Télécharger l’application" : "Download the app"
            }
            className="mt-4 flex flex-wrap gap-2"
          >
            {storeLinks.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-button portfolio-button-secondary"
              >
                <SmartphoneIcon size={16} aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <ProjectGallery
        key={slug}
        project={project}
        title={projectTitle}
        locale={currentLocale}
      />

      {project.appStores?.ios && (
        <p className="px-2 text-xs text-muted-foreground">
          {currentLocale === "fr" ? "Visuels officiels de MBT Services · " : "Official MBT Services visuals · "}
          <a href={project.appStores.ios} className="underline underline-offset-4">
            App Store
          </a>
        </p>
      )}

      {/* Description Panel */}
      {projectDescription && (
        <>
          <Panel>
            <PanelHeader className="py-2">
              <PanelTitle className="text-lg">Description</PanelTitle>
            </PanelHeader>
            <PanelContent className="border-t border-dashed border-edge">
              <Prose className="prose-sm max-w-[72ch] sm:prose-base">
                <MarkdownClient>{projectDescription}</MarkdownClient>
              </Prose>
            </PanelContent>
          </Panel>
          <Separator />
        </>
      )}

      {project.id === "vigilus-group-site" && (
        <Panel>
          <PanelHeader>
            <PanelTitle>
              {currentLocale === "fr"
                ? "Sites Vigilus que j’ai réalisés"
                : "Vigilus websites I built"}
            </PanelTitle>
          </PanelHeader>
          <PanelContent className="space-y-3">
            <ul className="space-y-2">
              {PROJECTS.filter(({ id }) => vigilusProjectIds.includes(id)).map(
                (site) => (
                  <li
                    key={site.id}
                    className="flex flex-wrap items-baseline gap-x-3"
                  >
                    <a
                      href={site.link}
                      className="font-medium underline underline-offset-4"
                    >
                      {new URL(site.link).hostname}
                    </a>
                    {site.id !== project.id && (
                      <Link
                        href={`/projects/${site.id}`}
                        className="text-sm text-muted-foreground underline underline-offset-4"
                      >
                        {site.title}
                      </Link>
                    )}
                  </li>
                )
              )}
              <li>
                <a
                  href="https://vigilusmobility.com"
                  className="font-medium underline underline-offset-4"
                >
                  vigilusmobility.com
                </a>
                <span className="ml-3 text-sm text-muted-foreground">
                  {currentLocale === "fr"
                    ? "Redirection vers le site Mobility"
                    : "Redirects to the Mobility website"}
                </span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              {currentLocale === "fr"
                ? "Autres projets web réalisés pour Vigilus : Monétique, Technologie, Incendie et University."
                : "Other Vigilus web projects I built include Banking Technology, Technology, Fire Safety and University."}
            </p>
          </PanelContent>
        </Panel>
      )}

      {/* Technologies Panel */}
      {project.skills.length > 0 && (
        <>
          <Panel>
            <PanelHeader className="py-2">
              <PanelTitle className="text-lg">
                {translations.common.technologies}
              </PanelTitle>
            </PanelHeader>
            <PanelContent className="border-t border-dashed border-edge">
              <div className="flex flex-wrap gap-2">
                {project.skills
                  .filter(
                    (skill) =>
                      skill !== "Company Project" && skill !== "Client Project"
                  )
                  .map((skill) => (
                    <Tag key={skill} className="transition-all hover:scale-105">
                      {skill}
                    </Tag>
                  ))}
              </div>
            </PanelContent>
          </Panel>
          <Separator />
        </>
      )}

      {projectSectors.length > 0 && (
        <section className="portfolio-surface space-y-3">
          <h2 className="font-heading text-lg font-semibold">
            {currentLocale === "fr" ? "Secteurs liés à cette réalisation" : "Industries related to this project"}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {projectSectors.map(({ id, ...sector }) => (
              <li key={id}>
                <Link href={`/secteurs/${id}`} className="portfolio-button portfolio-button-secondary">
                  {sector[currentLocale].title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Navigation + CTA Panel */}
      <Panel>
        <PanelContent>
          {/* Navigation between projects */}
          <div className="mb-6 flex items-center justify-between gap-4">
            {previous ? (
              <Link
                href={`/projects/${previous.id}`}
                className="group flex items-center gap-2 rounded-lg border border-edge bg-background px-4 py-2 text-sm font-medium transition-all hover:border-foreground/20 hover:bg-muted/50"
              >
                <ChevronLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span className="hidden sm:inline">
                  {translations.common.previous}
                </span>
                <span className="max-w-[100px] truncate sm:max-w-none">
                  {previousTitle}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/projects/${next.id}`}
                className="group flex items-center gap-2 rounded-lg border border-edge bg-background px-4 py-2 text-sm font-medium transition-all hover:border-foreground/20 hover:bg-muted/50"
              >
                <span className="max-w-[100px] truncate sm:max-w-none">
                  {nextTitle}
                </span>
                <span className="hidden sm:inline">
                  {translations.common.next}
                </span>
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <div />
            )}
          </div>

          {project.id === "site-web-cooperative-police" && (
            <Link
              href="/projects/cooperative-police-platform"
              className="mb-4 inline-block text-sm underline underline-offset-4"
            >
              {currentLocale === "fr"
                ? "Voir la plateforme de gestion COHAPOL"
                : "See the COHAPOL member management platform"}
            </Link>
          )}
          {project.id === "cooperative-police-platform" && (
            <Link
              href="/projects/site-web-cooperative-police"
              className="mb-4 inline-block text-sm underline underline-offset-4"
            >
              {currentLocale === "fr"
                ? "Voir le projet de site institutionnel COHAPOL"
                : "See the COHAPOL public website project"}
            </Link>
          )}
          {project.id === "jotali-app" && (
            <Link
              href="/services/logiciel-metier-sur-mesure-dakar"
              className="mb-4 inline-block text-sm underline underline-offset-4"
            >
              {currentLocale === "fr"
                ? "Développement de logiciels métiers sur mesure à Dakar"
                : "Custom business software development in Dakar"}
            </Link>
          )}
          {/* CTA */}
          <div className="flex flex-wrap justify-center gap-3 border-t border-dashed border-edge pt-6">
            {project.link !== "#" && (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-button group"
              >
                {project.link.includes("/realisations/")
                  ? (currentLocale === "fr" ? "Voir la référence" : "View the case study")
                  : translations.common.viewOnline}
                <ExternalLinkIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
            <Link
              href="/contact"
              className="portfolio-button portfolio-button-secondary"
            >
              {currentLocale === "fr"
                ? "Parlons d’un projet similaire"
                : "Discuss a similar project"}
            </Link>
          </div>
        </PanelContent>
      </Panel>

      <Separator />
    </div>
  );
}
