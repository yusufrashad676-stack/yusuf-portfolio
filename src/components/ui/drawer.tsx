"use client";

import { forwardRef, type ReactNode, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type DrawerProps = HTMLAttributes<HTMLDivElement> & {
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  children: ReactNode;
};

const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  ({ open, onClose, side = "right", children, className, ...props }, ref) => {
    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50">
        <div
          className="bg-text/40 dark:bg-text-dark/60 fixed inset-0 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          className={cn(
            "fixed top-0 bottom-0 z-50 w-full max-w-sm overflow-y-auto",
            "bg-surface dark:bg-surface-dark",
            "p-6 shadow-xl",
            side === "right" ? "right-0" : "left-0",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    );
  },
);

Drawer.displayName = "Drawer";

export { Drawer };
