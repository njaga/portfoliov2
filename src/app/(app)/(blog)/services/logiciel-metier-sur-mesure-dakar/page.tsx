import type { Metadata } from "next";
import Link from "next/link";

import { addLocaleToPath } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/server-locale";

const path = "/services/logiciel-metier-sur-mesure-dakar";

const copy = {
  fr: {
    title: "Développement de logiciels métiers sur mesure à Dakar",
    description:
      "Développement de logiciels métiers à Dakar pour PME et organisations au Sénégal. Découvrez le cas Jotali et demandez un devis pour votre projet.",
    intro:
      "Je suis Ndiaga Ndiaye, développeur full stack à Dakar. Je conçois des logiciels métiers pour les entreprises qui veulent centraliser leurs données, suivre leurs opérations et donner à chaque équipe un outil adapté à ses tâches.",
    scope: "Quels processus peut-on intégrer ?",
    examples: [
      "Exploitation et terrain : missions, pointage, rondes, rapports d’intervention et supervision.",
      "Gestion commerciale : prospects, devis, factures, règlements et relances.",
      "Gestion interne : dossiers, habilitations, demandes, validations et tableaux de bord.",
    ],
    caseTitle: "Jotali : pointage et rondes des agents de sécurité",
    caseIntro:
      "Chez Prosen, j’ai travaillé sur Jotali pour la gestion des rondes et du pointage des agents de sécurité. Les agents doivent pouvoir signaler un incident pendant une ronde, et les superviseurs ont besoin d’un historique pour contrôler les passages et examiner les alertes.",
    caseSteps: [
      "Sur le terrain, les agents scannent des QR codes aux points de contrôle et peuvent signaler un incident avec une photo.",
      "Côté supervision, les rondes en cours, les alertes et l’historique des patrouilles rendent les informations de terrain consultables.",
      "L’application mobile a été développée avec React Native, Expo et TypeScript.",
    ],
    caseLink: "Voir la fiche de l’application Jotali",
    process: "Comment se déroule le développement ?",
    processSteps: [
      "Cadrage. On décrit un processus réel, les utilisateurs, les données à reprendre et les validations attendues.",
      "Première version. On livre un parcours complet et on le fait tester par les personnes qui l’utiliseront.",
      "Déploiement. On prépare la reprise des données, les accès, la formation et la maintenance selon le périmètre convenu.",
    ],
    other: "Autres réalisations de logiciels métiers",
    links: [
      [
        "/projects/cooperative-police-platform",
        "COHAPOL — plateforme de gestion des adhérents",
      ],
      ["/projects/kamit-core", "Kamit Core — gestion interne et opérations"],
      ["/projects/kamit-sales", "Kamit Sales — CRM, devis et facturation"],
      ["/projects/kamit-field", "Kamit Field — suivi des équipes terrain"],
      ["/projects/kamit-fleet", "Kamit Fleet — gestion de flotte"],
      ["/projects/kamit-immo", "Kamit Immo — gestion immobilière"],
    ],
    question: "De quoi dépend le devis ?",
    answer:
      "Le prix dépend des workflows, du nombre de rôles, des intégrations, des données à migrer et du support prévu. Pour démarrer, envoyez le processus à améliorer, les outils utilisés aujourd’hui et votre échéance.",
    quote: "Demander un devis pour un logiciel métier",
  },
  en: {
    title: "Custom Business Software Development in Dakar",
    description:
      "Custom business software for SMEs and organisations in Senegal. Explore the Jotali case and request a quote from a Dakar-based full-stack developer.",
    intro:
      "I’m Ndiaga Ndiaye, a full-stack developer based in Dakar. I build business software for companies that need to centralise data, track operations and give each team tools suited to its work.",
    scope: "Which workflows can we build for?",
    examples: [
      "Field operations: assignments, attendance, patrols, reports and supervision.",
      "Sales operations: prospects, quotes, invoices, payments and follow-ups.",
      "Internal operations: records, permissions, requests, approvals and dashboards.",
    ],
    caseTitle: "Jotali: attendance and patrols for security teams",
    caseIntro:
      "At Prosen, I worked on Jotali to help manage security officers’ attendance and patrols. Officers need to flag incidents during a patrol, and supervisors need a history of checkpoint visits and alerts.",
    caseSteps: [
      "In the field, officers scan QR codes at checkpoints and can attach a photo to an incident report.",
      "Supervisors can consult active patrols, alerts and patrol history.",
      "The mobile app was developed with React Native, Expo and TypeScript.",
    ],
    caseLink: "See the Jotali mobile app project",
    process: "How is the software built?",
    processSteps: [
      "Scope. We map a real process, its users, the data to migrate and the required approvals.",
      "First release. We deliver a complete workflow and test it with the people who will use it.",
      "Rollout. We plan data migration, access, training and maintenance according to the agreed scope.",
    ],
    other: "More business software projects",
    links: [
      [
        "/projects/cooperative-police-platform",
        "COHAPOL — member management platform",
      ],
      ["/projects/kamit-core", "Kamit Core — internal operations"],
      ["/projects/kamit-sales", "Kamit Sales — CRM, quotes and invoicing"],
      ["/projects/kamit-field", "Kamit Field — field team management"],
      ["/projects/kamit-fleet", "Kamit Fleet — fleet management"],
      ["/projects/kamit-immo", "Kamit Immo — property management"],
    ],
    question: "What determines the quote?",
    answer:
      "Cost depends on workflows, user roles, integrations, data migration and ongoing support. Start by sharing the process you want to improve, your current tools and your target date.",
    quote: "Request a quote for custom software",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { title, description } = copy[locale];
  return localizedMetadata(locale, path, title, description);
}

export default async function Page() {
  const locale = await getRequestLocale();
  const content = copy[locale];
  const quoteHref = addLocaleToPath("/contact", locale);

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-8 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_section]:space-y-3">
      <header className="space-y-4">
        <Link
          href={addLocaleToPath("/services", locale)}
          className="text-sm underline underline-offset-4"
        >
          {locale === "fr" ? "Tous les services" : "All services"}
        </Link>
        <h1 className="font-heading text-3xl font-semibold">{content.title}</h1>
        <p>{content.intro}</p>
        <Link
          href={quoteHref}
          className="inline-block rounded-lg bg-primary px-4 py-2 text-primary-foreground"
        >
          {content.quote}
        </Link>
      </header>

      <section>
        <h2>{content.scope}</h2>
        <ul className="list-disc space-y-2 pl-5">
          {content.examples.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{content.caseTitle}</h2>
        <p>{content.caseIntro}</p>
        <ul className="list-disc space-y-2 pl-5">
          {content.caseSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link
          href={addLocaleToPath("/projects/jotali-app", locale)}
          className="underline underline-offset-4"
        >
          {content.caseLink}
        </Link>
      </section>

      <section>
        <h2>{content.process}</h2>
        <ol className="list-decimal space-y-2 pl-5">
          {content.processSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section>
        <h2>{content.other}</h2>
        <ul className="list-disc space-y-2 pl-5">
          {content.links.map(([href, label]) => (
            <li key={href}>
              <Link
                href={addLocaleToPath(href, locale)}
                className="underline underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{content.question}</h2>
        <p>{content.answer}</p>
        <Link
          href={quoteHref}
          className="inline-block rounded-lg bg-primary px-4 py-2 text-primary-foreground"
        >
          {content.quote}
        </Link>
      </section>
    </article>
  );
}
