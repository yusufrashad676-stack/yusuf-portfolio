"use client";

import type { ReactNode, ElementType } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
};

export function Reveal({ children, as: Tag = "div", className, delay = 0 }: RevealProps) {
  const { ref, isInView } = useInView({ threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Tag className={className}>{children}</Tag>
    </motion.div>
  );
}
