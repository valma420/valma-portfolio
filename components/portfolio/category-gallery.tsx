"use client";

import Link from "next/link";
import type { PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { categoryProjectEntries, disciplineNames, entryTitle, projectHref, projectPeriod } from "@/lib/projects/catalogue";
import { ArrowIcon } from "./project-presentation";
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
  const entries = categoryProjectEntries(projects, category);
  return <main className={`${styles.page} ${s.browsePage}`}>
    <SiteNavigation categoryPage language={language} onLanguageChange={toggleLanguage} />
    <div className={s.browseScroll} key={category} onScroll={event => event.currentTarget.toggleAttribute("data-scrolled", event.currentTarget.scrollTop > 4)}>
      <section className={s.category} aria-labelledby="category-title">
        <header className={s.categoryHeading}>
          <Link className={s.backLink} href="/#categories" aria-label={es ? "Volver a las disciplinas" : "Back to disciplines"}><ArrowIcon /></Link>
          <h1 id="category-title"><RevealText>{disciplineNames[category][language]}</RevealText></h1>
        </header>
        <div className={s.categoryGrid}>{entries.map(entry =>
          <ScrollReveal className={s.categoryReveal} key={entry.slug}>
            <Link className={s.categoryCard} href={projectHref(entry.project)}>
              <span className={s.coverFrame}><span className={s.projectCover}><ProjectCover project={entry.project} language={language} surface="grid" /></span></span>
              <div className={s.cardCaption}>
                <h2><FittedText>{entryTitle(entry, language)}</FittedText></h2>
                <p>{projectPeriod(entry.project)}</p><span className={s.cardArrow}><ArrowIcon next /></span>
              </div>
            </Link>
          </ScrollReveal>
        )}</div>
      </section>
    </div>
  </main>;
}
