import { SectionContainer } from "@/components/ui/section-container";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <SectionContainer className="py-32">
        <div className="flex flex-col items-center gap-6 text-center">
          <Heading as="h1" variant="display" className="text-accent">
            404
          </Heading>
          <Heading as="h2" variant="h3">
            Page Not Found
          </Heading>
          <Paragraph muted className="max-w-sm">
            The page you are looking for does not exist or has been moved.
          </Paragraph>
          <Button variant="secondary" className="mt-4">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </SectionContainer>
    </div>
  );
}
