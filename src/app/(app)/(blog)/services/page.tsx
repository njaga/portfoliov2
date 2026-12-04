"use client";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from "lucide-react";

import Link from "@/components/localized-link";
import { ProjectIllustration } from "@/features/profile/components/project-visual";
import { ServiceItem } from "@/features/profile/components/services/service-item";
import { SERVICES } from "@/features/profile/data/services";
import { useTranslation } from "@/hooks/use-translation";

import { serviceContent } from "./service-content";

export default function Page() {
  const { locale, t } = useTranslation();
  const fr = locale === "fr";
  const content = serviceContent[locale];

  return (
    <>
      <header className="portfolio-page-heading">
        <h1>{content.heading}</h1>
        <p>{t.services.description}</p>
        <div className="portfolio-actions">
          <Link href="/contact" className="portfolio-button">
            {t.services.getQuote}
            <ArrowRightIcon size={17} aria-hidden="true" />
          </Link>
          <Link
            href="/projects"
            className="portfolio-button portfolio-button-secondary"
          >
            {fr ? "Voir les réalisations" : "View my work"}
          </Link>
          <Link href="/secteurs" className="portfolio-button portfolio-button-secondary">
            {fr ? "Voir les secteurs" : "Explore industries"}
          </Link>
        </div>
      </header>

      <section className="portfolio-section" aria-labelledby="service-offers">
        <div className="portfolio-section-heading">
          <h2 id="service-offers">{content.offersHeading}</h2>
        </div>
        <div className="portfolio-service-grid">
          {content.offers.map((offer) => (
            <article key={offer.projectHref} className="showcase-card">
              <div className="bg-muted">
                <ProjectIllustration
                  kind={
                    offer.projectHref.includes("jotali")
                      ? "software"
                      : offer.projectHref.includes("paxton")
                        ? "website"
                        : "api"
                  }
                />
              </div>
              <div className="portfolio-surface flex flex-1 flex-col gap-3 !rounded-none !border-0">
                <h3 className="text-xl font-semibold tracking-tight">
                  {offer.title}
                </h3>
                <p className="grow text-sm">{offer.description}</p>
                {offer.projectHref === "/projects/jotali-app" && (
                  <Link
                    href="/services/logiciel-metier-sur-mesure-dakar"
                    className="portfolio-text-link"
                  >
                    {fr
                      ? "L’offre logiciels métiers à Dakar"
                      : "Custom software services in Dakar"}
                    <ArrowRightIcon size={15} aria-hidden="true" />
                  </Link>
                )}
                {offer.projectHref === "/projects/mbt-services-super-app" && (
                <Link href="/services/api-integration" className="portfolio-text-link">
                  {fr ? "Développement d’API et intégrations" : "API development and integrations"}
                  <ArrowRightIcon size={15} aria-hidden="true" />
                </Link>
              )}
              <Link href={offer.projectHref} className="portfolio-text-link">
                  {offer.projectLabel}
                  <ArrowUpRightIcon size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="portfolio-surface grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_15rem]"
        aria-labelledby="search-and-growth"
      >
        <div className="space-y-4">
          <h2
            id="search-and-growth"
            className="text-2xl font-semibold tracking-tight"
          >
            {fr ? "SEO, GEO et growth hacking" : "SEO, GEO and growth hacking"}
          </h2>
          <p className="max-w-3xl">
            {fr
              ? "J’accompagne les entreprises sur le SEO technique et local, la stratégie de contenu, la visibilité dans les moteurs de réponse IA (GEO) et les expérimentations d’acquisition. Je relie les impressions, les pages d’entrée et les événements de contact pour savoir où agir."
              : "I help companies with technical and local SEO, content strategy, visibility in AI answer engines (GEO) and acquisition experiments. I connect impressions, landing pages and contact events to identify where to improve."}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link
                href="/projects/vigilus-group-site"
                className="portfolio-text-link"
              >
                {fr
                  ? "Sites et référencement Vigilus"
                  : "Vigilus websites and SEO"}
              </Link>
            </li>
            <li>
              <Link
                href="/projects/kumba-media"
                className="portfolio-text-link"
              >
                KUMBA
              </Link>
            </li>
            <li>
              <Link
                href="/projects/teranga-deals"
                className="portfolio-text-link"
              >
                Teranga Deals
              </Link>
            </li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl bg-muted">
          <ProjectIllustration kind="growth" />
        </div>
      </section>

      <section className="portfolio-section" aria-labelledby="capabilities">
        <div className="portfolio-section-heading">
          <h2 id="capabilities">{content.capabilitiesHeading}</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>div]:h-full">
          {SERVICES.map((service) => (
            <ServiceItem key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="portfolio-section" aria-labelledby="service-faq">
        <div className="portfolio-section-heading">
          <h2 id="service-faq">{content.faqHeading}</h2>
        </div>
        <div className="space-y-2">
          {content.questions.map(({ question, answer }) => (
            <details key={question} className="portfolio-surface group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDownIcon
                  size={18}
                  className="shrink-0 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-2xl text-sm">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="portfolio-page-heading">
        <h2 className="text-2xl font-semibold tracking-tight">
          {t.services.readyToStart}
        </h2>
        <div className="portfolio-actions">
          <Link href="/contact" className="portfolio-button">
            {t.services.getFreeQuote}
          </Link>
          <Link
            href="mailto:contact@ndiagandiaye.com"
            className="portfolio-button portfolio-button-secondary"
          >
            {t.services.emailDirectly}
          </Link>
        </div>
      </section>
    </>
  );
}
