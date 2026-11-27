import { notFound } from "next/navigation";
import { getPortfolioProjects } from "@/lib/projects/loader";
import { categoryEntries, disciplineNames, entryTitle } from "@/lib/projects/catalogue";
import type { ProjectCategory } from "@/lib/projects/types";
import { ProjectPage } from "@/components/portfolio/project-page";

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return (Object.keys(disciplineNames) as ProjectCategory[]).flatMap(category =>
    categoryEntries(projects, category).map(entry => ({ category, slug: entry.slug })));
}

async function resolveEntry(params: Promise<{ category: string; slug: string }>) {
  const { category, slug } = await params;
  if (!Object.hasOwn(disciplineNames, category)) notFound();
  const entries = categoryEntries(await getPortfolioProjects(), category as ProjectCategory);
  const entry = entries.find(item => item.slug === slug);
  if (!entry) notFound();
  return { entry, entries };
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { entry } = await resolveEntry(params);
  return { title: `${entryTitle(entry, "es")} — VALMA`, robots: entry.project ? undefined : { index: false, follow: true } };
}

export default async function ProjectRoute({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { entry, entries } = await resolveEntry(params);
  return <ProjectPage entry={entry} entries={entries} />;
}
