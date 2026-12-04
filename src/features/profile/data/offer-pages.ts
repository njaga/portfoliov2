type Details = {
  intro: string;
  points: [string, string, string];
};

type OfferPage = {
  projects: string[];
  fr: Details;
  en: Details;
};

export const servicePages: Record<string, OfferPage> = {
  "web-development": {
    projects: [
      "vigilus-group-site",
      "site-web-cooperative-police",
      "teranga-deals",
    ],
    fr: {
      intro:
        "Je conçois et développe des sites d’entreprise, des boutiques et des interfaces web. Pour une refonte, je prends en compte les contenus existants et les pages qui génèrent déjà du trafic.",
      points: [
        "Architecture des pages, design responsive et intégration front-end.",
        "Gestion des contenus, formulaires, catalogues ou parcours de commande.",
        "Préparation de la migration, du référencement technique et de la mesure des conversions.",
      ],
    },
    en: {
      intro:
        "I design and build company websites, online stores and web interfaces. When redesigning a site, I account for existing content and pages that already attract traffic.",
      points: [
        "Page architecture, responsive design and front-end implementation.",
        "Content management, forms, catalogues and checkout workflows.",
        "Migration planning, technical SEO and conversion measurement.",
      ],
    },
  },
  "api-integration": {
    projects: ["mbt-services-super-app", "kumba-media", "jotali-app"],
    fr: {
      intro:
        "Je développe des API REST et GraphQL pour relier applications mobiles, interfaces web et logiciels métiers. Je choisis la stack selon les contraintes du projet, notamment Node.js et TypeScript, Laravel et PHP ou Django et Python.",
      points: [
        "Modélisation des ressources, validation des données et contrôle des accès.",
        "Intégration de services tiers, gestion des webhooks et synchronisation des statuts.",
        "Documentation, tests des parcours critiques et suivi des erreurs après déploiement.",
      ],
    },
    en: {
      intro:
        "I build REST and GraphQL APIs connecting mobile apps, web interfaces and business software. I choose the stack to fit the project, including Node.js and TypeScript, Laravel and PHP or Django and Python.",
      points: [
        "Resource modelling, input validation and access control.",
        "Third-party integrations, webhooks and status synchronisation.",
        "Documentation, tests for critical workflows and error monitoring after deployment.",
      ],
    },
  },
  "mobile-development": {
    projects: ["jotali-app", "kamit-field-mobile", "mbt-services-super-app"],
    fr: {
      intro:
        "Je développe des applications iOS et Android, avec une attention particulière aux usages terrain et aux échanges avec le back-office.",
      points: [
        "Interfaces et navigation adaptées au mobile, avec React Native, Expo ou Flutter selon le projet.",
        "Intégration des API, notifications et accès aux fonctions de l’appareil.",
        "Gestion des connexions instables, des états d’erreur et de la publication sur les stores.",
      ],
    },
    en: {
      intro:
        "I build iOS and Android apps with particular attention to field use and integration with back-office systems.",
      points: [
        "Mobile interfaces and navigation using React Native, Expo or Flutter as appropriate.",
        "API integration, notifications and device capabilities.",
        "Handling unreliable connections, error states and app-store release.",
      ],
    },
  },
  "ui-ux-design": {
    projects: [
      "portfolio-designs",
      "paxton-securite-website",
      "portfolio-ndiaga",
    ],
    fr: {
      intro:
        "Je pars des tâches réelles des utilisateurs pour concevoir des interfaces web et mobiles. Le travail peut aller du cadrage et du prototype à l’intégration front-end.",
      points: [
        "Cartographie des parcours, wireframes et prototypes.",
        "Composants réutilisables, règles typographiques, états et comportements responsive.",
        "Vérification des parcours, de la navigation au clavier et de la lisibilité.",
      ],
    },
    en: {
      intro:
        "I design web and mobile interfaces around real user tasks, from scoping and prototyping to front-end implementation.",
      points: [
        "Journey mapping, wireframes and prototypes.",
        "Reusable components, typography, interaction states and responsive behaviour.",
        "Checks for key tasks, keyboard navigation and readability.",
      ],
    },
  },
  "digital-marketing": {
    projects: [
      "vigilus-group-site",
      "site-vitrine-vigilus-mobility",
      "kumba-media",
      "teranga-deals",
    ],
    fr: {
      intro:
        "J’accompagne les sites qui veulent améliorer leur visibilité et transformer des visites en demandes ou en ventes. Mon approche associe SEO, GEO, stratégie de contenu et expérimentation.",
      points: [
        "Audit d’indexation et de maillage, SEO local et analyse des intentions de recherche.",
        "Contenus et données structurées pour la recherche et les moteurs de réponse IA.",
        "Mesure dans Search Console et GA4, suivi des demandes et tests d’acquisition.",
      ],
    },
    en: {
      intro:
        "I help websites improve discoverability and turn visits into enquiries or sales through SEO, GEO, content strategy and experimentation.",
      points: [
        "Indexing and internal linking audits, local SEO and search intent analysis.",
        "Content and structured data for search and AI answer engines.",
        "Search Console and GA4 measurement, enquiry tracking and acquisition experiments.",
      ],
    },
  },
  "tech-consulting": {
    projects: [
      "mbt-services-super-app",
      "cooperative-police-platform",
      "kamit-core",
    ],
    fr: {
      intro:
        "J’aide les équipes à cadrer un projet, examiner une application existante ou choisir une architecture adaptée à leur façon de travailler.",
      points: [
        "Analyse des besoins, des dépendances et des risques de migration.",
        "Choix d’architecture et préparation d’un plan de mise en œuvre par priorités.",
        "Documentation des décisions et transmission aux personnes qui exploiteront le produit.",
      ],
    },
    en: {
      intro:
        "I help teams scope a project, review an existing application or choose an architecture that suits how they work.",
      points: [
        "Review of requirements, dependencies and migration risks.",
        "Architecture decisions and a prioritised implementation plan.",
        "Documented decisions and handover to the people who will operate the product.",
      ],
    },
  },
  "maintenance-support": {
    projects: ["vigilus-group-site", "kamit-website"],
    fr: {
      intro:
        "J’interviens sur des sites et applications existants pour corriger les incidents, améliorer la stabilité ou préparer les évolutions sans interrompre les usages courants.",
      points: [
        "Diagnostic d’incidents, corrections et validation des parcours impactés.",
        "Mises à jour des dépendances et contrôle des sauvegardes selon le périmètre.",
        "Contrôles de performance et suivi des déploiements.",
      ],
    },
    en: {
      intro:
        "I support existing websites and applications by resolving incidents, improving stability and preparing changes around ongoing use.",
      points: [
        "Incident diagnosis, fixes and validation of affected workflows.",
        "Dependency updates and backup checks according to scope.",
        "Performance checks and deployment monitoring.",
      ],
    },
  },
};
