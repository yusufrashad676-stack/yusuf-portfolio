"use client";

import { useScroll, useTransform, motion } from "framer-motion";

export function GridReveal() {
  const { scrollY } = useScroll();

  const opacity = useTransform(() => {
    if (typeof window === "undefined") return 0;
    const vh = window.innerHeight;
    const y = scrollY.get();
    if (y < vh * 0.75) return 0;
    if (y < vh * 0.95) return 0.06 * ((y - vh * 0.75) / (vh * 0.2));
    if (y < vh * 1.3) return 0.06;
    if (y < vh * 1.6) return 0.06 * (1 - (y - vh * 1.3) / (vh * 0.3));
    return 0;
  });

  return (
    <motion.div
      className="bg-dot dark:bg-dot-dark pointer-events-none fixed inset-0 z-0"
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}
