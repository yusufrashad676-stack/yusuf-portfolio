"use client";

import { useScroll, useSpring, motion } from "framer-motion";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      className="bg-accent fixed top-16 left-0 z-50 h-0.5 origin-left"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
