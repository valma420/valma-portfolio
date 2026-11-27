"use client";

import Link from "next/link";
import { useState } from "react";
import type { Language, PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { categoryEntries, disciplineNames, entryHref, entryTitle } from "@/lib/projects/catalogue";
import { MediaPlaceholder } from "./project-presentation";
import { SiteNavigation } from "./site-navigation";
import styles from "./records.module.css";
import s from "./project-pages.module.css";

export function CategoryGallery({ category, projects }: { category: ProjectCategory; projects: PortfolioProject[] }) {
  const [language, setLanguage] = useState<Language>("es");
  const es = language === "es";
  const entries = categoryEntries(projects, category);
  return <main className={styles.page}>
    <SiteNavigation categoryPage language={language} onLanguageChange={() => setLanguage(current => current === "es" ? "en" : "es")} />
    <section className={s.category} aria-labelledby="category-title"><Link className={s.backLink} href="/#categories">← {es ? "Volver a las disciplinas" : "Back to disciplines"}</Link><header className={s.categoryHeading}><h1 id="category-title">{disciplineNames[category][language]}</h1>{category === "social-media" && <span className={styles.wristbandGlobe} aria-hidden="true" />}<p>{es ? "Selección de proyectos / imágenes por sumar" : "Selected projects / images to add"}</p></header>
      <div className={s.categoryGrid}>{entries.map(entry => <Link className={s.categoryCard} href={entryHref(entry)} key={entry.slug}><MediaPlaceholder label={es ? "Portada por sumar" : "Cover to add"} className={s.categoryCover} language={language} /><h2>{entryTitle(entry, language)}</h2><p>{entry.project ? entry.project.year : (es ? "Maqueta / proyecto pendiente" : "Layout / project pending")}</p></Link>)}</div>
      <footer className={s.categoryFooter}><Link href="/#categories">{es ? "Explorar otras disciplinas" : "Explore other disciplines"}</Link><a href="mailto:vm.valentinamasso@gmail.com">{es ? "Hablemos." : "Let’s talk."}</a></footer>
    </section>
  </main>;
}
