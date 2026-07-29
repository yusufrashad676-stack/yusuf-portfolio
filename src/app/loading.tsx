"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";

export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <SectionContainer className="py-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="border-border border-t-accent h-8 w-8 animate-spin rounded-full border-2" />
          <span className="text-small text-text-muted dark:text-surface/50">Loading...</span>
        </motion.div>
      </SectionContainer>
    </div>
  );
}
