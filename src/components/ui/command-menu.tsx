"use client";

import { useState, useEffect, useCallback, forwardRef } from "react";
import { cn } from "@/utils/cn";
import { Search } from "lucide-react";

type CommandItem = {
  id: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
};

type CommandMenuProps = {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  placeholder?: string;
  className?: string;
};

const CommandMenu = forwardRef<HTMLDivElement, CommandMenuProps>(
  ({ open, onClose, items, placeholder = "Search...", className }, ref) => {
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);

    const filtered = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

    useEffect(() => {
      setSelectedIndex(0);
    }, [query]);

    const handleKeyDown = useCallback(
      (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
          return;
        }

        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
        }

        if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
        }

        if (e.key === "Enter" && filtered[selectedIndex]) {
          filtered[selectedIndex].onSelect();
          onClose();
        }
      },
      [filtered, selectedIndex, onClose],
    );

    useEffect(() => {
      if (open) {
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
      }
    }, [open, handleKeyDown]);

    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
        <div className="bg-text/40 fixed inset-0 backdrop-blur-sm" onClick={onClose} />
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          className={cn(
            "relative z-50 w-full max-w-md overflow-hidden rounded-xl",
            "bg-surface dark:bg-surface-dark",
            "border-border dark:border-border-dark border",
            "shadow-xl",
            "mx-4",
            className,
          )}
        >
          <div className="border-border dark:border-border-dark flex items-center gap-3 border-b px-4 py-3">
            <Search className="text-text-muted dark:text-surface/50 h-4 w-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="text-body text-text dark:text-surface placeholder:text-text-muted dark:placeholder:text-surface/40 flex-1 bg-transparent focus:outline-none"
              autoFocus
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="text-body text-text-muted dark:text-surface/50 py-6 text-center">
                No results found.
              </div>
            ) : (
              filtered.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.onSelect();
                    onClose();
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left",
                    "text-body transition-colors duration-100",
                    index === selectedIndex
                      ? "bg-surface-elevated dark:bg-surface-elevated-dark text-text dark:text-surface"
                      : "text-text/70 dark:text-surface/70 hover:bg-surface-elevated dark:hover:bg-surface-elevated-dark",
                  )}
                >
                  <span>{item.label}</span>
                  {item.shortcut && (
                    <kbd className="text-caption text-text-muted dark:text-surface/40">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    );
  },
);

CommandMenu.displayName = "CommandMenu";

export { CommandMenu };
