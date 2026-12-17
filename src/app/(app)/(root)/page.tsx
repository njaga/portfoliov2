import dayjs from "dayjs";
import { ArrowUpRightIcon, GitBranchIcon } from "lucide-react";
import Image from "next/image";
import type { ProfilePage as PageSchema, WithContext } from "schema-dts";

import { USER } from "@/data/user";
import { About } from "@/features/profile/components/about";
import { Blog } from "@/features/profile/components/blog";
import { Certifications } from "@/features/profile/components/certifications";
import { Experiences } from "@/features/profile/components/experiences";
import { FeaturedWork } from "@/features/profile/components/featured-work";
import { Overview } from "@/features/profile/components/overview";
import { ProfileHeader } from "@/features/profile/components/profile-header";
import { Services } from "@/features/profile/components/services";
import { SocialLinks } from "@/features/profile/components/social-links";
import { TeckStack } from "@/features/profile/components/teck-stack";
import { addLocaleToPath, type Locale } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/server-locale";
import { cn } from "@/lib/utils";

export default async function Page() {
  const locale = await getRequestLocale();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd(locale)).replace(/</g, "\\u003c"),
        }}
      />

      <div className="portfolio-shell">
        <ProfileHeader locale={locale} />
        <FeaturedWork locale={locale} />

        <Overview />
        <Separator />

        <SocialLinks />
        <Separator />

        <About />
        <Separator />

        <TeckStack />
        <Separator />

        <GitHubWrapped locale={locale} />
        <Separator />

        <Experiences />
        <Separator />

        <Services />
        <Separator />

        <Blog />
        <Separator />

        <Certifications />
        <Separator />
      </div>
    </>
  );
}

function GitHubWrapped({ locale }: { locale: Locale }) {
  const isFrench = locale === "fr";

  return (
    <section
      id="github-wrapped-2026"
      aria-labelledby="github-wrapped-title"
      className="my-5 scroll-mt-24 sm:my-8"
    >
      <a
        href="https://git-wrapped.com/2026/njaga"
        className="portfolio-surface group grid min-w-0 items-center gap-5 transition-colors hover:border-foreground/45 motion-reduce:transition-none md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-7"
      >
        <div className="min-w-0 px-1 sm:px-2 lg:px-4">
          <p className="portfolio-eyebrow !gap-2">
            <GitBranchIcon size={15} aria-hidden="true" />
            GitHub Wrapped 2026
          </p>
          <h2
            id="github-wrapped-title"
            className="mt-3 text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-balance"
          >
            {isFrench ? "Mon année en code" : "My year in code"}
          </h2>
          <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
            {isFrench
              ? "Mes contributions, les langages que j’ai le plus utilisés et les moments forts de mon année sur GitHub."
              : "My contributions, most-used languages, and highlights from a year on GitHub."}
          </p>
          <span className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background px-3.5 text-sm font-medium group-hover:bg-muted sm:mt-5">
            {isFrench ? "Voir le bilan complet" : "See the full recap"}
            <ArrowUpRightIcon size={16} aria-hidden="true" />
          </span>
        </div>
        <div className="min-w-0 rounded-xl border border-edge bg-muted/35 p-1.5 sm:p-2">
          <Image
            src="https://git-wrapped.com/api/github/wrapped-card?username=njaga&theme=0"
            alt={
              isFrench
                ? "Carte GitHub Wrapped 2026 de @njaga"
                : "@njaga’s GitHub Wrapped 2026 card"
            }
            width={1200}
            height={630}
            unoptimized
            referrerPolicy="no-referrer"
            className="block h-auto w-full rounded-lg bg-muted"
          />
        </div>
      </a>
    </section>
  );
}

function getPageJsonLd(locale: Locale): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${USER.website}${addLocaleToPath("/", locale)}#profile`,
    dateCreated: dayjs(USER.dateCreated).toISOString(),
    mainEntity: {
      "@type": "Person",
      "@id": `${USER.website}/#person`,
      name: USER.displayName,
      identifier: USER.username,
      url: USER.website,
      image: `${USER.website}${USER.avatar}`,
      jobTitle: USER.jobTitle,
      sameAs: USER.otherWebsites,
      knowsAbout: [
        "Full-stack web development",
        "Laravel",
        "Next.js",
        "SaaS",
        "Digital transformation",
        "Custom business software",
        "Technical and local SEO",
        "Generative engine optimization (GEO)",
        "Growth marketing",
      ],
      worksFor: {
        "@type": "Organization",
        name: "KAMIT Digital Solutions",
        url: "https://kamit.tech",
      },
      homeLocation: {
        "@type": "Place",
        name: USER.address,
      },
    },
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
