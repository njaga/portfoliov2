import { ArrowDownRightIcon, ArrowRightIcon, MapPinIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { USER } from "@/data/user";
import { addLocaleToPath, type Locale } from "@/lib/i18n";

export function ProfileHeader({ locale }: { locale: Locale }) {
  const fr = locale === "fr";

  return (
    <section className="portfolio-hero">
      <div className="portfolio-hero-copy">
        <p className="portfolio-eyebrow">
          <MapPinIcon size={15} aria-hidden="true" /> Dakar, {fr ? "Sénégal" : "Senegal"}
        </p>
        <h1>{USER.displayName}</h1>
        <p className="portfolio-hero-role">
          {fr ? "Développeur full stack & entrepreneur digital" : "Full-stack developer & digital entrepreneur"}
        </p>
        <p className="portfolio-hero-intro">
          {fr
            ? "Je conçois des logiciels métiers, des sites web et des produits SaaS. J’accompagne aussi leur visibilité avec le SEO, le GEO et les tests d’acquisition."
            : "I build business software, websites and SaaS products. I help them reach their audiences through SEO, GEO and acquisition experiments."}
        </p>
        <div className="portfolio-actions">
          <Link href={addLocaleToPath("/contact", locale)} className="portfolio-button">
            {fr ? "Parlons de votre projet" : "Discuss your project"}
            <ArrowRightIcon size={17} aria-hidden="true" />
          </Link>
          <Link href="#projects" className="portfolio-button portfolio-button-secondary">
            {fr ? "Voir les réalisations" : "View selected work"}
            <ArrowDownRightIcon size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="portfolio-portrait">
        <Image
          src={USER.avatar}
          alt={USER.displayName}
          fill
          sizes="(min-width: 1024px) 405px, (min-width: 768px) 34vw, 88vw"
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
}
