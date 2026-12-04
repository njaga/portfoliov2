import type { Project } from "../types/projects";

const projectScreenshots: Record<string, string[]> = {
  "kumba-media": ["covers/kumba.webp"],
  "vigilus-group-site": ["covers/vigilus.webp"],
  "site-vitrine-vigilus-nettoyage": ["covers/nettoyage.webp"],
  "site-vitrine-vigilus-securite": ["covers/securite.webp"],
  "site-vitrine-vigilus-mobility": ["covers/mobility.webp"],
  "site-vitrine-vigilus-properties": ["covers/properties.webp"],
  colorfusion: ["colorfusion.png"],
  "convertisseur-documents": ["convertisseur.png"],
  digaccess: ["digaccess.png"],
  gainde: ["gainde-app.png", "gainde.png"],
  "happy-avantages-app": ["happy-avantages.png"],
  "jotali-app": ["jotali.png"],
  "kamit-website": ["kamit-website.png"],
  kdm: ["kdm.png"],
  "kinsiba-app": ["kinsiba-app.png"],
  kinsiba: ["kinsiba.png"],
  "kns-services": ["kns-services.png"],
  "longrich-agence-senegal": ["longrich.png"],
  "mtech-website": ["mtech-plus.png"],
  "site-web-mtech-plus": ["mtech-plus.png"],
  noflay: ["noflay.png"],
  "portfolio-designs": ["ui-ux-designs.png"],
  "portfolio-ndiaga": ["portfolio-ndiaga.png"],
  prosen: ["prosen.png"],
  reflet: ["reflet.png"],
  securis: ["securis.png"],
  "securis-site": ["securis.png"],
  "senegal-commerce": ["senegal-commerce.png", "senegalcommerce.png"],
  sensouq: ["sensouq.png"],
  sentol221: ["sentol.png"],
  "sidibe-et-frere": ["sidibe-et-freres.png"],
  "sunu-ride": ["sunu-ride.png"],
  "xof-converter": ["xof-converter.png"],
};

export function getProjectImages(project: Project) {
  return [
    ...new Set([
      ...(project.images ?? []),
      ...(projectScreenshots[project.id] ?? []).map(
        (name) => `/projects/${name}`
      ),
      ...(project.logo ? [project.logo] : []),
    ]),
  ];
}
