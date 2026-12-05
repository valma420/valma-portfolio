"use client";

import Link from "next/link";
import { disciplineNames, entryTitle, projectHref, type PublishedProjectEntry } from "@/lib/projects/catalogue";
import { SiteNavigation } from "./site-navigation";
import { useLanguage, usePageMetadata } from "./language-provider";
import { ArrowIcon, ProjectPresentation } from "./project-presentation";
import common from "./records.module.css";
import s from "./project-pages.module.css";

export function ProjectPage({ entry, entries }: { entry: PublishedProjectEntry; entries: PublishedProjectEntry[] }) {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  usePageMetadata(`${entryTitle(entry, language)} — VALMA`);
  const index = entries.findIndex(item => item.slug === entry.slug);
  const previous = entries[(index - 1 + entries.length) % entries.length];
  const next = entries[(index + 1) % entries.length];
  return <main className={common.page} data-valma-project>
    <SiteNavigation categoryPage language={language} onLanguageChange={toggleLanguage} />
    <div className={s.projectPage}><Link className={s.backLink} href={`/trabajos/${entry.category}`} aria-label={`${es ? "Volver a" : "Back to"} ${disciplineNames[entry.category][language]}`}><ArrowIcon /></Link><ProjectPresentation key={entry.slug} entry={entry} language={language} />
      {entries.length > 1 && <nav className={s.projectNavigation} aria-label={es ? "Más proyectos de esta categoría" : "More projects in this category"}>
        <Link href={projectHref(previous.project)} aria-label={`${es ? "Proyecto anterior" : "Previous project"}: ${entryTitle(previous, language)}`}><ArrowIcon /><span>{entryTitle(previous, language)}</span></Link>
        <Link href={projectHref(next.project)} aria-label={`${es ? "Proyecto siguiente" : "Next project"}: ${entryTitle(next, language)}`}><span>{entryTitle(next, language)}</span><ArrowIcon next /></Link>
      </nav>}
    </div>
  </main>;
}
