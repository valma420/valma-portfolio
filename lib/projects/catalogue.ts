import type { Language, PortfolioProject, ProjectCategory } from "./types";

export function projectPeriod(project: Pick<PortfolioProject, "year" | "yearEnd">) {
  return project.yearEnd && project.yearEnd !== project.year ? `${project.year}–${project.yearEnd}` : String(project.year);
}

export const disciplineNames: Record<ProjectCategory, Record<Language, string>> = {
  "social-media": { es: "Social Media", en: "Social Media" },
  branding: { es: "Branding", en: "Branding" },
  "ux-ui": { es: "UX/UI", en: "UX/UI" },
  "graphic-systems": { es: "Graphic", en: "Graphic" },
};

type CategorySlot = {
  category: ProjectCategory;
  position: number;
};

export type PublishedProjectEntry = CategorySlot & { slug: string; project: PortfolioProject };
export type ProjectEntry = PublishedProjectEntry | (CategorySlot & { project: null });

export function categoryProjectEntries(projects: PortfolioProject[], category: ProjectCategory): PublishedProjectEntry[] {
  return projects.filter(project => project.category === category)
    .map((project, index) => ({ slug: project.slug, category, position: index + 1, project }));
}

export function entryTitle(entry: ProjectEntry, language: Language) {
  // This academic piece uses a translated title; brand and client names stay intact.
  if (entry.project?.slug === "kit-esoterico") return entry.project.translations[language].title;
  return entry.project?.client ?? `${language === "es" ? "Proyecto por sumar" : "Project to add"} ${String(entry.position).padStart(2, "0")}`;
}

export function projectHref(project: PortfolioProject) {
  return `/trabajos/${project.category}/${project.slug}`;
}
