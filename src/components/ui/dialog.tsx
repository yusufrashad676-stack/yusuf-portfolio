"use client";

import { forwardRef, type ReactNode, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type DialogProps = HTMLAttributes<HTMLDivElement> & {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
};

const Dialog = forwardRef<HTMLDivElement, DialogProps>(
  ({ open, onClose, title, description, children, className, ...props }, ref) => {
    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="bg-text/40 dark:bg-text-dark/60 fixed inset-0 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          ref={ref}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby={title ? "dialog-title" : undefined}
          aria-describedby={description ? "dialog-description" : undefined}
          className={cn(
            "relative z-50 w-full max-w-md rounded-xl",
            "bg-surface dark:bg-surface-dark",
            "p-6 shadow-xl",
            "mx-4",
            className,
          )}
          {...props}
        >
          {title && (
            <h2 id="dialog-title" className="text-h4 text-text dark:text-surface font-medium">
              {title}
            </h2>
          )}
          {description && (
            <p
              id="dialog-description"
              className="text-body text-text-muted dark:text-surface/50 mt-2"
            >
              {description}
            </p>
          )}
          <div className="mt-4">{children}</div>
        </div>
      </div>
    );
  },
);

Dialog.displayName = "Dialog";

export { Dialog };
