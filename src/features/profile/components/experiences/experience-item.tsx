import { BriefcaseIcon } from "lucide-react";
import React from "react";

import type { Experience } from "../../types/experiences";
import { ExperiencePositionItem } from "./experience-position-item";

export function ExperienceItem({ experience }: { experience: Experience }) {
  return (
    <div className="space-y-3 border-b border-edge py-4">
      <div className="flex items-center gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <BriefcaseIcon className="size-4" />
        </span>

        <h3 className="font-heading text-lg leading-snug font-medium">
          {experience.company}
        </h3>

        {experience.current && (
          <span className="relative flex shrink-0 items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex size-3 motion-safe:animate-ping rounded-full bg-info opacity-50"></span>
            <span className="relative inline-flex size-2 rounded-full bg-info"></span>
          </span>
        )}
      </div>

      <div className="space-y-2 sm:pl-9">
        {experience.positions.map((position) => {
          return <ExperiencePositionItem key={position.id} position={position} />;
        })}
      </div>
    </div>
  );
}
