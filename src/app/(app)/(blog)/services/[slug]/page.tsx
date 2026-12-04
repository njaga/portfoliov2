import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OfferPage } from "@/features/profile/components/offer-page";
import { servicePages } from "@/features/profile/data/offer-pages";
import { sectors } from "@/features/profile/data/sectors";
import { SERVICES } from "@/features/profile/data/services";
import { localizedMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/server-locale";
import { getTranslatedService } from "@/lib/translations";

type Props = { params: Promise<{ slug: string }> };

function getService(slug: string) {
  const service = SERVICES.find(({ id }) => id === slug);
  const details = servicePages[slug];
  if (!service || !details) notFound();
  return { service, details };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale();
  const { service } = getService(slug);
  const translated = getTranslatedService(slug, locale) || service;
  return localizedMetadata(
    locale,
    `/services/${slug}`,
    translated.title,
    translated.description
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const locale = await getRequestLocale();
  const { service, details } = getService(slug);
  const { intro, points } = details[locale];
  return (
    <OfferPage
      locale={locale}
      title={getTranslatedService(slug, locale)?.title || service.title}
      intro={intro}
      points={points}
      projectIds={details.projects}
      backHref="/services"
      backLabel={locale === "fr" ? "Toutes les prestations" : "All services"}
      related={{
        title: locale === "fr" ? "Secteurs concernés" : "Relevant sectors",
        links: sectors
          .filter(({ services }) => services.includes(slug))
          .map(({ id, ...sector }) => ({
            href: `/secteurs/${id}`,
            label: sector[locale].title,
          })),
      }}
    />
  );
}
