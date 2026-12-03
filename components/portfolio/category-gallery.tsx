"use client";

import Link from "next/link";
import type { PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { categoryEntries, disciplineNames, entryTitle, projectHref, projectPeriod } from "@/lib/projects/catalogue";
import { ArrowIcon, MediaPlaceholder } from "./project-presentation";
import { SiteNavigation } from "./site-navigation";
import { useLanguage, usePageMetadata } from "./language-provider";
import { RevealText, ScrollReveal } from "./scroll-reveal";
import { FittedText } from "./fitted-text";
import { ProjectCover } from "./project-case";
import styles from "./records.module.css";
import s from "./project-pages.module.css";

export function CategoryGallery({ category, projects }: { category: ProjectCategory; projects: PortfolioProject[] }) {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  usePageMetadata(`${disciplineNames[category][language]} — VALMA`);
  const entries = categoryEntries(projects, category);
  return <main className={styles.page}>
    <SiteNavigation categoryPage language={language} onLanguageChange={toggleLanguage} />
    <section className={s.category} aria-labelledby="category-title"><header className={s.categoryHeading}><Link className={s.backLink} href="/#categories" aria-label={es ? "Volver a las disciplinas" : "Back to disciplines"}><ArrowIcon /></Link><h1 id="category-title"><RevealText>{disciplineNames[category][language]}</RevealText></h1></header>
      <div className={s.categoryGrid}>{entries.map(entry => {
        const card = <>
          <span className={s.coverFrame}>
            {entry.project ? <span className={s.projectCover}><ProjectCover project={entry.project} language={language} surface="grid" /></span>
              : <MediaPlaceholder label={es ? "Portada por sumar" : "Cover to add"} className={s.categoryCover} language={language} />}
          </span>
          <div className={s.cardCaption}><h2><FittedText>{entryTitle(entry, language)}</FittedText></h2><p>{entry.project ? projectPeriod(entry.project) : "—"}</p><span className={s.cardArrow}><ArrowIcon next /></span></div>
        </>;
        return <ScrollReveal className={s.categoryReveal} key={entry.project?.slug ?? `slot:${entry.position}`}>
          {entry.project
            ? <Link className={s.categoryCard} href={projectHref(entry.project)}>{card}</Link>
            : <div className={s.categoryCard}>{card}</div>}
        </ScrollReveal>;
      })}</div>
    </section>
  </main>;
}
