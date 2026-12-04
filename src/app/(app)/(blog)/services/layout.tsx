import type { Metadata } from "next";

import { getTranslations } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/server-locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getTranslations(locale);

  const title =
    locale === "fr"
      ? "Création de sites web et logiciels métiers à Dakar"
      : "Web Development and Custom Software in Dakar";
  const description =
    locale === "fr"
      ? "Sites web, logiciels métiers et applications SaaS sur mesure au Sénégal. Découvrez les réalisations de Ndiaga Ndiaye et demandez un devis."
      : t.services.description;

  return localizedMetadata(locale, "/services", title, description);
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
