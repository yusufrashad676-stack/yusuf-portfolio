import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { notebookEntries } from "@/content/notebook";
import { NotebookContent } from "./notebook-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notebookEntries.map((e) => ({ slug: e.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = notebookEntries.find((e) => e.slug === slug);
  if (!entry) return {};
  return {
    title: `${entry.title} — Notebook`,
    description: (entry.content[0] ?? "").slice(0, 160),
  };
}

export default async function NotebookEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = notebookEntries.find((e) => e.slug === slug);
  if (!entry) notFound();
  return <NotebookContent entry={entry} />;
}
