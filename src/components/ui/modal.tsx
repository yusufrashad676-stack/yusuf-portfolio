"use client";

import { forwardRef, type ReactNode, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type ModalProps = HTMLAttributes<HTMLDivElement> & {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ open, onClose, children, className, ...props }, ref) => {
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
          role="dialog"
          aria-modal="true"
          className={cn(
            "relative z-50 w-full max-w-lg rounded-xl",
            "bg-surface dark:bg-surface-dark",
            "p-6 shadow-xl",
            "mx-4",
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

Modal.displayName = "Modal";

export { Modal };
