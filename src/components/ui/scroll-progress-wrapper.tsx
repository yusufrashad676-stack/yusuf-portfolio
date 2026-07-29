"use client";

import { ScrollProgress } from "@/components/ui/scroll-progress";
import { useScrollPosition } from "@/hooks/use-scroll";

export function ScrollProgressWrapper() {
  const { scrollProgress } = useScrollPosition();
  return <ScrollProgress progress={scrollProgress} />;
}
