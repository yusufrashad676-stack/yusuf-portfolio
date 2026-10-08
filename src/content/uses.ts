export type UseCategory = {
  key: string;
  label: string;
  items: { name: string; detail: string }[];
};

/**
 * PUBLIC "TOOLS I USE" CONTENT.
 *
 * Currently empty: the earlier hardware/software/editor details were never
 * confirmed by the owner and are stored in `src/content/uses/drafts.ts`.
 * Add confirmed items here (or move entries out of the draft file) to make the
 * /uses route publish again.
 */
export const uses: UseCategory[] = [];
