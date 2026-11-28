"use client";

import Link from "next/link";
import { useState } from "react";
import type { Language, PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { categoryEntries, disciplineNames, entryHref, entryTitle } from "@/lib/projects/catalogue";
import { ArrowIcon, MediaPlaceholder } from "./project-presentation";
import { SiteNavigation } from "./site-navigation";
import styles from "./records.module.css";
import s from "./project-pages.module.css";

export function CategoryGallery({ category, projects }: { category: ProjectCategory; projects: PortfolioProject[] }) {
  const [language, setLanguage] = useState<Language>("es");
  const es = language === "es";
  const entries = categoryEntries(projects, category);
  return <main className={styles.page}>
    <SiteNavigation categoryPage language={language} onLanguageChange={() => setLanguage(current => current === "es" ? "en" : "es")} />
    <section className={s.category} aria-labelledby="category-title"><header className={s.categoryHeading}><Link className={s.backLink} href="/#categories" aria-label={es ? "Volver a las disciplinas" : "Back to disciplines"}><ArrowIcon /></Link><h1 id="category-title">{category === "graphic-systems" ? "Graphic" : disciplineNames[category][language]}</h1></header>
      <div className={s.categoryGrid}>{entries.map(entry => <Link className={s.categoryCard} href={entryHref(entry)} key={entry.slug}><MediaPlaceholder label={es ? "Portada por sumar" : "Cover to add"} className={s.categoryCover} language={language} /><div className={s.cardCaption}><h2>{entryTitle(entry, language)}</h2><p>{entry.project?.year ?? "—"}</p></div></Link>)}</div>
    </section>
  </main>;
}
