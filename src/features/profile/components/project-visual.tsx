import {
  Building2Icon,
  ChartNoAxesCombinedIcon,
  Code2Icon,
  Globe2Icon,
  Layers3Icon,
  ListChecksIcon,
  NewspaperIcon,
  PaletteIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SmartphoneIcon,
  TruckIcon,
  WorkflowIcon,
} from "lucide-react";
import Image from "next/image";

import { getProjectImages } from "../data/project-visuals";
import type { Project } from "../types/projects";

export function ProjectIllustration({
  kind,
  label,
}: {
  kind: string;
  label?: string;
}) {
  const Icon = /kumba|media|news/.test(kind)
    ? NewspaperIcon
    : /commerce|teranga|sensouq|delices|shop/.test(kind)
      ? /delices/.test(kind)
        ? ListChecksIcon
        : ShoppingBagIcon
      : /fleet|mobility|ride|yoonu/.test(kind)
        ? TruckIcon
        : /vigilus|paxton|secur|safe|prevention/.test(kind)
          ? ShieldCheckIcon
          : /immo|properties|cooperative/.test(kind)
            ? Building2Icon
            : /marketing|sales|growth|facturation|payor/.test(kind)
              ? ChartNoAxesCombinedIcon
              : /mobile|jotali|app/.test(kind)
                ? SmartphoneIcon
                : /field|core|management/.test(kind)
                  ? ListChecksIcon
                  : /design|branding/.test(kind)
                    ? PaletteIcon
                    : /website|site|web-development/.test(kind)
                      ? Globe2Icon
                      : /api/.test(kind)
                        ? Code2Icon
                        : /software|consulting/.test(kind)
                          ? WorkflowIcon
                          : Layers3Icon;

  const layout = /mobile|jotali|app|yoonu/.test(kind)
    ? "phone"
    : /teranga|commerce|shop|sensouq|delices/.test(kind)
      ? "catalog"
      : /website|web-development|site|design|branding/.test(kind)
        ? "website"
        : "dashboard";

  return (
    <div
      className="showcase-illustration"
      data-layout={layout}
      aria-hidden="true"
    >
      <div className="showcase-diagram">
        <div className="showcase-diagram-mark">
          <Icon strokeWidth={1.35} />
        </div>
        <div className="showcase-diagram-pattern">
          <span />
          <span />
          <span />
        </div>
      </div>
      {label && <span className="showcase-art-label">{label}</span>}
    </div>
  );
}

export function ProjectVisual({
  project,
  title,
  large = false,
  priority = false,
}: {
  project: Project;
  title: string;
  large?: boolean;
  priority?: boolean;
}) {
  const image = getProjectImages(project)[0];
  const photo =
    image && /covers\/(nettoyage|securite|properties)\.webp$/.test(image);
  return (
    <div
      className={
        large ? "showcase-media showcase-media-large" : "showcase-media"
      }
    >
      {image ? (
        <Image
          src={image}
          alt={large ? title : ""}
          fill
          sizes={
            large
              ? "(min-width: 1200px) 1100px, 95vw"
              : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 95vw"
          }
          priority={priority}
          className={
            photo ? "showcase-image showcase-image-photo" : "showcase-image"
          }
        />
      ) : (
        <ProjectIllustration kind={project.id} label={title} />
      )}
    </div>
  );
}
