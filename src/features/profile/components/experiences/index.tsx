"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import React from "react";

import { CollapsibleList } from "@/components/collapsible-list";
import { useTranslation } from "@/hooks/use-translation";
import { defaultLocale, getTranslations } from "@/lib/i18n";

import { EXPERIENCES } from "../../data/experiences";
import { Panel, PanelHeader, PanelTitle } from "../panel";
import { ExperienceItem } from "./experience-item";

export function Experiences() {
  const { t, mounted } = useTranslation();
  const translations = mounted ? t : getTranslations(defaultLocale);

  return (
    <Panel id="experience" className="min-w-0 rounded-xl border before:hidden after:hidden">
      <PanelHeader className="border-b border-edge py-3 after:hidden">
        <PanelTitle className="text-2xl sm:text-3xl">
          {translations.experience.title}
          <sup className="ml-1 font-mono text-sm text-muted-foreground select-none">
            ({EXPERIENCES.length})
          </sup>
        </PanelTitle>
      </PanelHeader>

      <AccordionPrimitive.Root
        type="multiple"
        asChild
      >
        <div className="px-3 sm:px-4">
          <CollapsibleList
            items={EXPERIENCES}
            max={2}
            keyExtractor={(experience) => experience.company}
            renderItem={(experience) => (
              <ExperienceItem experience={experience} />
            )}
          />
        </div>
      </AccordionPrimitive.Root>
    </Panel>
  );
}
