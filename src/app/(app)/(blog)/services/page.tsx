"use client";

import { ArrowLeftIcon, MailIcon } from "lucide-react";

import Link from "@/components/localized-link";
import { ServiceItem } from "@/features/profile/components/services/service-item";
import { SERVICES } from "@/features/profile/data/services";
import { useTranslation } from "@/hooks/use-translation";

import { serviceContent } from "./service-content";

export default function Page() {
  const { locale, t: translations } = useTranslation();
  const content = serviceContent[locale];

  return (
    <div className="min-h-svh [--color-services:#3B82F6] dark:[--color-services:#60A5FA]">
      {/* Header */}
      <div className="flex items-center justify-between p-2 pl-4">
        <Link
          href="/#services"
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          {translations.common.backToPortfolio}
        </Link>

        <Link
          href="/contact"
          className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <MailIcon className="h-4 w-4" />
          {translations.services.getQuote}
        </Link>
      </div>

      {/* Title */}
      <div className="screen-line-after px-4">
        <h1 className="font-heading text-3xl font-semibold">
          {content.heading}
        </h1>
      </div>

      <div className="screen-line-after p-4">
        <p className="font-mono text-sm text-muted-foreground">
          {translations.services.description}
        </p>
      </div>

      <section className="screen-line-after space-y-5 p-4" aria-labelledby="service-offers">
        <h2 id="service-offers" className="font-heading text-xl font-semibold">
          {content.offersHeading}
        </h2>
        {content.offers.map((offer) => (
          <div key={offer.projectHref} className="space-y-2">
            <h3 className="font-heading text-lg font-semibold">{offer.title}</h3>
            <p className="text-sm text-muted-foreground">{offer.description}</p>
            <Link href={offer.projectHref} className="text-sm font-medium underline underline-offset-4">
              {offer.projectLabel}
            </Link>
          </div>
        ))}
      </section>

      {/* Services Grid */}
      <div className="relative pt-4">
        <div className="absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden lg:grid-cols-2">
          <div className="border-r border-edge"></div>
          <div className="border-l border-edge"></div>
        </div>

        <h2 className="px-4 font-heading text-xl font-semibold">{content.capabilitiesHeading}</h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {SERVICES.map((service) => (
            <div key={service.id} className="p-4">
              <ServiceItem service={service} />
            </div>
          ))}
        </div>
      </div>

      <section className="screen-line-before space-y-4 p-4" aria-labelledby="service-faq">
        <h2 id="service-faq" className="font-heading text-xl font-semibold">
          {content.faqHeading}
        </h2>
        {content.questions.map(({ question, answer }) => (
          <div key={question} className="space-y-1">
            <h3 className="font-heading text-base font-semibold">{question}</h3>
            <p className="text-sm text-muted-foreground">{answer}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <div className="screen-line-before p-4">
        <div className="rounded-xl border border-edge bg-muted/50 p-6 text-center">
          <h2 className="mb-2 font-heading text-xl font-semibold">
            {translations.services.readyToStart}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {translations.services.letsDiscuss}
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <MailIcon className="h-4 w-4" />
              {translations.services.getFreeQuote}
            </Link>
            <Link
              href="mailto:contact@ndiagandiaye.com"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-edge px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              {translations.services.emailDirectly}
            </Link>
          </div>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}
