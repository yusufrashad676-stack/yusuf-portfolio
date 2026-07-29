"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";

export function Identity() {
  return (
    <SectionContainer id="identity" className="py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label">Who I Am</p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            I build software that lives in production, not in staging.
          </h2>
          <div className="text-body-lg text-text-muted dark:text-surface/60 mt-8 space-y-5 leading-relaxed">
            <p>
              Systems should survive the first deployment and the thousandth. I design for
              operability and quiet confidence — knowing it will work when it matters.
            </p>
            <p>
              I work across frontend architecture, backend services, AI integration, and developer
              tooling. The problems I choose live at the boundary of engineering, product strategy,
              and user experience.
            </p>
            <p>I write code. I design systems. They work, they feel right, and they evolve.</p>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
