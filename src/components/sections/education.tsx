"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { person } from "@/content/person";

export function Education() {
  const { education } = person;
  return (
    <SectionContainer id="education" className="py-14 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-4xl">
          <p className="section-label" data-index="05">
            Education
          </p>
          <div className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark mt-8 rounded-xl border p-6 md:flex md:items-center md:justify-between md:p-8">
            <div>
              <h3 className="text-h4 text-text dark:text-surface font-medium">
                {education.program}
              </h3>
              <p className="text-body text-text-muted dark:text-surface/60 mt-2 leading-relaxed">
                {education.institution}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3 md:mt-0">
              <span className="text-caption text-text-muted dark:text-surface/50 font-mono">
                Expected graduation {education.expectedGraduation}
              </span>
              <Badge variant="accent" size="sm">
                {education.status}
              </Badge>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
