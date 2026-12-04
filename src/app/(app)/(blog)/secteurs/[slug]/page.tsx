import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OfferPage } from "@/features/profile/components/offer-page";
import { sectors } from "@/features/profile/data/sectors";
import { SERVICES } from "@/features/profile/data/services";
import { localizedMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/server-locale";
import { getTranslatedService } from "@/lib/translations";

type Props = { params: Promise<{ slug: string }> };

function getSector(slug: string) {
  const sector = sectors.find(({ id }) => id === slug);
  if (!sector) notFound();
  return sector;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale();
  const { title, intro } = getSector(slug)[locale];
  return localizedMetadata(locale, `/secteurs/${slug}`, title, intro);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const locale = await getRequestLocale();
  const sector = getSector(slug);
  return (
    <OfferPage
      {...sector[locale]}
      locale={locale}
      projectIds={sector.projects}
      backHref="/secteurs"
      backLabel={locale === "fr" ? "Tous les secteurs" : "All industries"}
      related={{
        title: locale === "fr" ? "Prestations liées" : "Related services",
        links: SERVICES.filter(({ id }) => sector.services.includes(id)).map(
          ({ id, title }) => ({
            href: `/services/${id}`,
            label: getTranslatedService(id, locale)?.title || title,
          })
        ),
      }}
    />
  );
}
