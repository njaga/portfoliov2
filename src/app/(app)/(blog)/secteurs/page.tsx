import { ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ProjectIllustration } from "@/features/profile/components/project-visual";
import { sectors } from "@/features/profile/data/sectors";
import { addLocaleToPath } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/server-locale";

const content = {
  fr: {
    title: "Secteurs d’intervention",
    description:
      "Découvrez mes réalisations et prestations par secteur à Dakar, au Sénégal et ailleurs.",
  },
  en: {
    title: "Industries",
    description:
      "Explore my work and digital services by industry in Dakar, Senegal and beyond.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { title, description } = content[locale];
  return localizedMetadata(locale, "/secteurs", title, description);
}

export default async function Page() {
  const locale = await getRequestLocale();
  const { title, description } = content[locale];
  return (
    <>
      <header className="portfolio-page-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className="portfolio-section showcase-grid">
        {sectors.map(({ id, ...sector }) => (
          <Link
            key={id}
            href={addLocaleToPath(`/secteurs/${id}`, locale)}
            className="showcase-card"
          >
            <div className="bg-muted">
              <ProjectIllustration kind={id} />
            </div>
            <div className="showcase-card-body">
              <div className="showcase-card-heading">
                <h2 className="font-semibold">{sector[locale].title}</h2>
                <ArrowUpRightIcon size={18} aria-hidden="true" />
              </div>
              <p>{sector[locale].intro}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
