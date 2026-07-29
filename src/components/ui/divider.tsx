import { cn } from "@/utils/cn";

type DividerProps = {
  className?: string;
  vertical?: boolean;
};

export function Divider({ className, vertical }: DividerProps) {
  return (
    <div
      className={cn(
        vertical
          ? "bg-border dark:bg-border-dark h-4 w-px"
          : "bg-border dark:bg-border-dark h-px w-full",
        className,
      )}
      role="separator"
      aria-orientation={vertical ? "vertical" : "horizontal"}
    />
  );
}
