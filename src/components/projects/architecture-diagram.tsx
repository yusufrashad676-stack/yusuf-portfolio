import type { ArchitectureLayer } from "@/types";

type ArchitectureDiagramProps = {
  layers: ArchitectureLayer[];
};

export function ArchitectureDiagram({ layers }: ArchitectureDiagramProps) {
  return (
    <div className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark overflow-hidden rounded-xl border">
      <div className="border-border/50 dark:border-border-dark/50 border-b px-6 py-3">
        <span className="text-caption text-text-muted dark:text-surface/50 font-mono tracking-wider uppercase">
          System Architecture
        </span>
      </div>
      <div className="divide-border/50 dark:divide-border-dark/50 divide-y">
        {layers.map((layer) => (
          <div
            key={layer.name}
            className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-small text-accent shrink-0 font-mono">{layer.name}</span>
            <div className="flex flex-wrap gap-1.5">
              {layer.items.map((item) => (
                <span
                  key={item}
                  className="text-caption text-text-muted dark:text-surface/50 bg-border/50 dark:bg-border-dark/50 rounded-md px-2 py-0.5 font-mono"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
