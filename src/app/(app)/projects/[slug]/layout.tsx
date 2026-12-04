import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SITE_INFO } from "@/config/site";
import { PROJECTS } from "@/features/profile/data/projects";
import { addLocaleToPath, getLanguageAlternates } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/server-locale";
import { getTranslatedProject } from "@/lib/translations";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    return notFound();
  }

  const locale = await getRequestLocale();

  const projectTranslation = getTranslatedProject(slug, locale);
  const title = projectTranslation?.title || project.title;
  const description = (projectTranslation?.description || project.description)?.split("\n")[0];

  const ogImage = project.logo || SITE_INFO.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: addLocaleToPath(`/projects/${slug}`, locale),
      languages: getLanguageAlternates(`/projects/${slug}`),
    },
    openGraph: {
      url: addLocaleToPath(`/projects/${slug}`, locale),
      locale: locale === "fr" ? "fr_SN" : "en_US",
      type: "website",
      title,
      description,
      images: {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
