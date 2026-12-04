type Sector = {
  id: string;
  projects: string[];
  services: string[];
  fr: { title: string; intro: string; points: string[] };
  en: { title: string; intro: string; points: string[] };
};

export const sectors: Sector[] = [
  {
    id: "securite-facility-management",
    projects: [
      "vigilus-group-site",
      "jotali-app",
      "paxton-securite-website",
      "site-vitrine-vigilus-nettoyage",
    ],
    services: ["web-development", "mobile-development", "digital-marketing"],
    fr: {
      title: "Sécurité et facility management",
      intro:
        "Sites de services et applications terrain pour la sécurité privée, le nettoyage et le facility management.",
      points: [
        "Présenter les offres par secteur et orienter les demandes vers le bon interlocuteur.",
        "Suivre les rondes, les présences et les signalements depuis le terrain.",
        "Structurer les contenus et la visibilité locale selon les zones d’intervention.",
      ],
    },
    en: {
      title: "Security and Facility Management",
      intro:
        "Service websites and field applications for private security, cleaning and facility management.",
      points: [
        "Present services by industry and route enquiries to the right team.",
        "Track patrols, attendance and field reports.",
        "Structure content and local visibility around service areas.",
      ],
    },
  },
  {
    id: "mobilite-logistique",
    projects: [
      "mbt-services-super-app",
      "site-vitrine-vigilus-mobility",
      "kamit-fleet",
      "kamit-fleet-mobile",
    ],
    services: ["api-integration", "mobile-development", "ui-ux-design"],
    fr: {
      title: "Mobilité et logistique",
      intro:
        "Plateformes de transport, de location et de livraison, outils de suivi et de gestion de flotte.",
      points: [
        "Fluidifier la demande de réservation ou de course.",
        "Transmettre les statuts et le suivi aux clients et aux équipes terrain.",
        "Rassembler les données de flotte et les opérations dans des interfaces exploitables.",
      ],
    },
    en: {
      title: "Mobility and Logistics",
      intro:
        "Transport, rental and delivery platforms, with tracking and fleet-management tools.",
      points: [
        "Make booking and ride requests easier.",
        "Share status and tracking information with customers and field teams.",
        "Bring fleet data and operations into usable interfaces.",
      ],
    },
  },
  {
    id: "immobilier",
    projects: [
      "site-vitrine-vigilus-properties",
      "kamit-immo",
      "site-web-cooperative-police",
    ],
    services: ["web-development", "ui-ux-design", "digital-marketing"],
    fr: {
      title: "Immobilier et habitat",
      intro:
        "Sites immobiliers, catalogues de biens et logiciels utilisés pour la gestion locative et l’habitat.",
      points: [
        "Présenter les biens, leurs caractéristiques et leurs zones.",
        "Simplifier les demandes de visite et les prises de contact.",
        "Structurer la gestion des baux, des dossiers et des règlements.",
      ],
    },
    en: {
      title: "Real Estate and Housing",
      intro:
        "Property websites, listing catalogues and software for rental management and housing.",
      points: [
        "Show properties, their features and locations.",
        "Simplify viewing requests and enquiries.",
        "Organise leases, records and payments.",
      ],
    },
  },
  {
    id: "commerce-restauration",
    projects: ["teranga-deals", "qr-delices", "mbt-services-super-app"],
    services: [
      "web-development",
      "api-integration",
      "ui-ux-design",
      "digital-marketing",
    ],
    fr: {
      title: "Commerce et restauration",
      intro:
        "Boutiques, menus digitaux et parcours de commande pour commerçants et restaurateurs.",
      points: [
        "Créer des catalogues accessibles sur mobile et faciles à mettre à jour.",
        "Organiser commande, retrait ou livraison et suivi par le client.",
        "Relier la boutique et les opérations via les intégrations utiles au commerce.",
      ],
    },
    en: {
      title: "Commerce and Food Service",
      intro:
        "Online shops, digital menus and ordering workflows for retailers and restaurants.",
      points: [
        "Build mobile-friendly catalogues that are easy to update.",
        "Organise ordering, pickup or delivery and customer tracking.",
        "Connect checkout and operations with relevant integrations.",
      ],
    },
  },
  {
    id: "medias-edition",
    projects: ["kumba-media", "kumba-intelligence"],
    services: ["web-development", "api-integration", "digital-marketing"],
    fr: {
      title: "Médias et édition numérique",
      intro:
        "Plateformes éditoriales et outils d’automatisation pour produire, organiser et diffuser des contenus.",
      points: [
        "Organiser les rubriques, les articles et les parcours de lecture.",
        "Relier les outils de collecte, de traitement et de publication.",
        "Travailler l’indexation et la distribution des contenus.",
      ],
    },
    en: {
      title: "Media and Digital Publishing",
      intro:
        "Publishing platforms and automation tools for producing, organising and distributing content.",
      points: [
        "Organise sections, articles and reading journeys.",
        "Connect collection, processing and publishing tools.",
        "Improve indexing and content distribution.",
      ],
    },
  },
  {
    id: "gestion-entreprise-cooperatives",
    projects: [
      "cooperative-police-platform",
      "logiciel-facturation-mtech-plus",
      "kamit-core",
      "kamit-sales",
    ],
    services: ["api-integration", "tech-consulting", "maintenance-support"],
    fr: {
      title: "PME et coopératives",
      intro:
        "Logiciels métiers pour les équipes qui gèrent des dossiers, des ventes et des opérations internes.",
      points: [
        "Centraliser les adhérents, prospects, documents ou demandes.",
        "Structurer les accès et les validations par rôle.",
        "Relier les opérations au suivi commercial, à la facturation ou aux rapports.",
      ],
    },
    en: {
      title: "SMEs and Cooperatives",
      intro:
        "Business software for teams managing records, sales and internal operations.",
      points: [
        "Centralise members, prospects, documents or requests.",
        "Structure access and approvals by role.",
        "Connect operations with sales tracking, invoicing or reporting.",
      ],
    },
  },
];
