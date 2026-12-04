"use client";

import { ArrowRightIcon, MailIcon } from "lucide-react";

import Link from "@/components/localized-link";
import { ProjectImage } from "@/components/ui/project-image";
import { PROJECTS } from "@/features/profile/data/projects";
import { useTranslation } from "@/hooks/use-translation";
import { defaultLocale, getTranslations } from "@/lib/i18n";
import { getTranslatedProject } from "@/lib/translations";

const PLATFORM_PROJECT_IDS = new Set([
  "payor",
  "kamit-fleet",
  "kamit-fleet-mobile",
  "kamit-field",
  "kamit-field-mobile",
  "kamit-immo",
  "kamit-sales",
  "kamit-core",
  "sensouq",
  "teranga-deals",
  "kumba-media",
  "one-safe",
  "sentol221",
  "senegal-commerce",
  "sunu-ride",
]);

const BUSINESS_APP_PROJECT_IDS = new Set([
  "mtech-erp",
  "jotali-app",
  "cooperative-police-platform",
  "prosen-facturation",
  "kinsiba-app",
  "gainde",
  "noflay",
  "happy-avantages-app",
]);

function getProjectSophistication(projectId: string) {
  if (PLATFORM_PROJECT_IDS.has(projectId)) return "platform";
  if (BUSINESS_APP_PROJECT_IDS.has(projectId)) return "business";
  return "presence";
}

export default function Page() {
  const { t, locale, mounted } = useTranslation();
  const translations = mounted ? t : getTranslations(defaultLocale);
  const currentLocale = mounted ? locale : defaultLocale;
  const sophisticationGroups =
    currentLocale === "fr"
      ? [
          {
            id: "platform",
            title: "Plateformes et suites logicielles",
            description:
              "Produits SaaS, suites métiers, plateformes transactionnelles et architectures multi-modules.",
          },
          {
            id: "business",
            title: "Applications métiers",
            description:
              "Outils opérationnels, back-offices et applications internes adaptés aux processus des équipes.",
          },
          {
            id: "presence",
            title: "Sites web, identité et outils",
            description:
              "Sites vitrines, identités visuelles, portfolios et produits spécialisés.",
          },
        ]
      : [
          {
            id: "platform",
            title: "Platforms and software suites",
            description:
              "SaaS products, business suites, transactional platforms and multi-module systems.",
          },
          {
            id: "business",
            title: "Business applications",
            description:
              "Operational tools, back-office products and process-driven internal apps.",
          },
          {
            id: "presence",
            title: "Websites, branding and tools",
            description:
              "Marketing websites, visual identity work, portfolios and lighter digital products.",
          },
        ];

  const groupedProjects = sophisticationGroups
    .map((group) => ({
      ...group,
      projects: PROJECTS.filter(
        (project) => getProjectSophistication(project.id) === group.id
      ),
    }))
    .filter((group) => group.projects.length > 0);

  return (
    <div className="min-h-svh [--color-project:#3B82F6] dark:[--color-project:#60A5FA]">
      <header className="portfolio-page-heading">
        <h1>{currentLocale === "fr" ? "Réalisations" : "Projects"}</h1>
        <p>
          {currentLocale === "fr"
            ? "Sites web, applications métiers et produits SaaS conçus pour mes clients ou développés avec Kamit."
            : "Websites, business applications and SaaS products built for clients or developed with Kamit."}
        </p>
        <div className="portfolio-actions">
          {groupedProjects.map((group) => (
            <a key={group.id} href={`#projects-${group.id}`} className="portfolio-button portfolio-button-secondary">
              {group.title}
            </a>
          ))}
        </div>
      </header>

      {/* Projects Grid */}
      <div className="portfolio-section">
        <div className="space-y-8">
          {groupedProjects.map((group) => (
            <section key={group.id} id={`projects-${group.id}`} className="space-y-4 scroll-mt-24">
              <div className="px-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-heading text-2xl font-semibold">
                    {group.title}
                  </h2>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {group.projects.length}
                  </span>
                </div>
                <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
                  {group.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.projects.map((Project) => {
                  const projectTranslation = getTranslatedProject(
                    Project.id,
                    currentLocale
                  );
                  const projectTitle =
                    projectTranslation?.title || Project.title;
                  const projectDescription =
                    projectTranslation?.description || Project.description;

                  let descContent = null;
                  if (projectDescription) {
                    if (projectDescription.includes("- ")) {
                      const lines = projectDescription.split(/\r?\n/);
                      const firstLine = lines[0];
                      const bulletLines = lines.filter((line) =>
                        line.trim().startsWith("-")
                      );
                      descContent = (
                        <>
                          <p className="mb-1 line-clamp-1 font-medium">
                            {firstLine}
                          </p>
                          <ul className="list-disc pl-5 text-xs text-muted-foreground">
                            {bulletLines.slice(0, 2).map((line) => (
                              <li key={line}>{line.replace(/^\s*-\s*/, "")}</li>
                            ))}
                          </ul>
                        </>
                      );
                    } else {
                      descContent = (
                        <p className="line-clamp-2">{projectDescription}</p>
                      );
                    }
                  }

                  return (
                    <Link
                      key={Project.id}
                      href={`/projects/${Project.id}`}
                      className="portfolio-work group/project gap-2 p-2"
                    >
                      {Project.logo && <ProjectImage src={Project.logo} alt="" />}

                      <div className="flex flex-col gap-1 p-2">
                        <h3 className="flex items-center gap-2 font-heading text-lg leading-snug font-medium text-balance decoration-(--color-project) underline-offset-4 group-hover/project:underline">
                          {projectTitle}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {Project.time}
                        </p>
                        {descContent}
                        <div className="mt-2 flex flex-wrap gap-1">
                          {Project.skills
                            .filter(
                              (skill) =>
                                skill !== "Company Project" &&
                                skill !== "Client Project"
                            )
                            .slice(0, 4)
                            .map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground"
                              >
                                {skill}
                              </span>
                            ))}
                          {Project.skills.filter(
                            (skill) =>
                              skill !== "Company Project" &&
                              skill !== "Client Project"
                          ).length > 4 && (
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
                              +
                              {Project.skills.filter(
                                (skill) =>
                                  skill !== "Company Project" &&
                                  skill !== "Client Project"
                              ).length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="screen-line-before p-4">
        <div className="rounded-xl border border-edge bg-muted/50 p-6 text-center">
          <h2 className="mb-2 font-heading text-xl font-semibold">
            {translations.projects.haveProject}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {translations.projects.excited}
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <MailIcon className="h-4 w-4" />
              {translations.projects.startProject}
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-edge px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              {translations.projects.viewServices}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}
