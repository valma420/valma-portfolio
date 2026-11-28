import type { Language, PortfolioProject, ProjectCategory } from "./types";

export const disciplineNames: Record<ProjectCategory, Record<Language, string>> = {
  "social-media": { es: "Redes sociales", en: "Social Media" },
  branding: { es: "Identidad", en: "Branding" },
  "ux-ui": { es: "UX/UI", en: "UX/UI" },
  "graphic-systems": { es: "Gráfica", en: "Graphic Systems" },
};

export type ProjectEntry = {
  slug: string;
  category: ProjectCategory;
  position: number;
  project: PortfolioProject | null;
};

export function categoryEntries(projects: PortfolioProject[], category: ProjectCategory): ProjectEntry[] {
  const entries: ProjectEntry[] = projects.filter(project => project.category === category)
    .map((project, index) => ({ slug: project.slug, category, position: index + 1, project }));
  while (entries.length < 6) {
    const position = entries.length + 1;
    entries.push({ slug: `por-sumar-${position}`, category, position, project: null });
  }
  return entries;
}

export function entryTitle(entry: ProjectEntry, language: Language) {
  return entry.project?.client ?? `${language === "es" ? "Proyecto por sumar" : "Project to add"} ${String(entry.position).padStart(2, "0")}`;
}

export function entryHref(entry: ProjectEntry) {
  return `/trabajos/${entry.category}/${entry.slug}`;
}
