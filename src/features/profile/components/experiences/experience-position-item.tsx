import { ChevronDownIcon } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";

import { MarkdownClient } from "@/components/markdown";
import { Tag } from "@/components/ui/tag";
import { Prose } from "@/components/ui/typography";
import { useTranslation } from "@/hooks/use-translation";

import type { ExperiencePosition } from "../../types/experiences";
import { ExperienceIcon } from "./experience-position-icon";

export function ExperiencePositionItem({
  position,
}: {
  readonly position: ExperiencePosition;
}) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";

  const title = isFr && position.titleFr ? position.titleFr : position.title;
  const year = isFr && position.yearFr ? position.yearFr : position.year;
  const employmentType =
    isFr && position.employmentTypeFr
      ? position.employmentTypeFr
      : position.employmentType;
  const description =
    isFr && position.descriptionFr
      ? position.descriptionFr
      : position.description;
  const skills =
    isFr && position.skillsFr ? position.skillsFr : position.skills;

  return (
    <AccordionPrimitive.Item value={position.id} asChild>
      <div className="min-w-0 rounded-xl border border-edge">
        <AccordionPrimitive.Header asChild>
          <h4>
            <AccordionPrimitive.Trigger className="group/experience flex min-h-14 w-full items-start gap-3 rounded-xl p-3 text-left sm:p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                <ExperienceIcon className="size-4" icon={position.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-sm leading-snug font-semibold sm:text-base">
                  {title}
                </span>
                <span className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs text-muted-foreground sm:text-sm">
                  {employmentType && <span>{employmentType}</span>}
                  <span>{year}</span>
                </span>
              </span>
              <ChevronDownIcon
                className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/experience:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </AccordionPrimitive.Trigger>
          </h4>
        </AccordionPrimitive.Header>

        <AccordionPrimitive.Content className="overflow-hidden duration-300 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
          {description && (
            <Prose className="prose-sm max-w-[72ch] min-w-0 px-3 pb-2 break-words sm:px-4 sm:pl-[3.75rem]">
              <MarkdownClient>{description}</MarkdownClient>
            </Prose>
          )}

          {Array.isArray(skills) && skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 px-3 pt-1 pb-3 sm:px-4 sm:pl-[3.75rem]">
              {skills.map((skill) => (
                <Tag key={skill} className="max-w-full whitespace-normal">
                  {skill}
                </Tag>
              ))}
            </div>
          )}
        </AccordionPrimitive.Content>
      </div>
    </AccordionPrimitive.Item>
  );
}
