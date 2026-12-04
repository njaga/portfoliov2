import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { addLocaleToPath, type Locale } from "@/lib/i18n";

import { PROJECTS } from "../data/projects";
import { ProjectVisual } from "./project-visual";

const work = [
  {
    title: "Jotali",
    slug: "jotali-app",
    type: {
      fr: "Application mobile · Prosen",
      en: "Mobile application · Prosen",
    },
    description: {
      fr: "Pointage et supervision des rondes des agents de sécurité.",
      en: "Attendance and patrol supervision for security teams.",
    },
  },
  {
    title: "Vigilus Groupe",
    slug: "vigilus-group-site",
    type: { fr: "Sites web · SEO", en: "Websites · SEO" },
    description: {
      fr: "Création et refonte des sites du Groupe et de ses filiales.",
      en: "Websites and redesigns for the Group and its subsidiaries.",
    },
  },
  {
    title: "Kamit Digital Solutions",
    slug: "kamit-website",
    type: {
      fr: "Agence digitale · Logiciels métiers",
      en: "Digital agency · Business software",
    },
    description: {
      fr: "Un écosystème de produits pour les équipes commerciales, terrain et opérationnelles.",
      en: "A suite of tools for sales, field and operations teams.",
    },
  },
];

export function FeaturedWork({ locale }: { locale: Locale }) {
  const fr = locale === "fr";

  return (
    <section id="projects" className="portfolio-section scroll-mt-24">
      <div className="portfolio-section-heading">
        <h2>{fr ? "Réalisations sélectionnées" : "Selected work"}</h2>
        <Link
          href={addLocaleToPath("/projects", locale)}
          className="portfolio-text-link"
        >
          {fr ? "Tous les projets" : "All projects"}{" "}
          <ArrowUpRightIcon size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="portfolio-work-grid">
        {work.map((item) => {
          const project = PROJECTS.find(({ id }) => id === item.slug);
          if (!project) return null;
          return (
            <Link
              key={item.slug}
              href={addLocaleToPath(`/projects/${item.slug}`, locale)}
              className="portfolio-work group"
            >
              <ProjectVisual project={project} title={item.title} />
              <div className="portfolio-work-body">
                <p className="portfolio-eyebrow">{item.type[locale]}</p>
                <h3>
                  {item.title}
                  <ArrowUpRightIcon size={18} aria-hidden="true" />
                </h3>
                <p>{item.description[locale]}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
