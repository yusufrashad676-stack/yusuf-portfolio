"use client";

import { SectionContainer } from "@/components/ui/section-container";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  void error;
  return (
    <div className="flex flex-1 items-center justify-center">
      <SectionContainer className="py-32">
        <div className="flex flex-col items-center gap-6 text-center">
          <Heading as="h1" variant="display" className="text-accent">
            500
          </Heading>
          <Heading as="h2" variant="h3">
            Something went wrong
          </Heading>
          <Paragraph muted className="max-w-sm">
            An unexpected error occurred. The issue has been logged.
          </Paragraph>
          <div className="mt-4 flex gap-4">
            <Button variant="secondary" onClick={reset}>
              Try again
            </Button>
            <Button variant="secondary">
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
