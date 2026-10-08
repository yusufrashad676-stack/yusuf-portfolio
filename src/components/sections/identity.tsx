"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { person } from "@/content/person";

export function Identity() {
  return (
    <SectionContainer id="about" className="py-16 md:py-24">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label" data-index="01">
            Who I Am
          </p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            Problem-first. Systems-minded.
          </h2>
          <div className="text-body-lg text-text-muted dark:text-surface/60 mt-6 space-y-5 leading-relaxed md:mt-8">
            {person.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
