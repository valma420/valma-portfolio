"use client";

import Link from "next/link";
import { useState } from "react";
import { disciplineNames, entryHref, entryTitle, type ProjectEntry } from "@/lib/projects/catalogue";
import type { Language } from "@/lib/projects/types";
import { SiteNavigation } from "./site-navigation";
import { ProjectPresentation } from "./project-presentation";
import common from "./records.module.css";
import s from "./project-pages.module.css";

export function ProjectPage({ entry, entries }: { entry: ProjectEntry; entries: ProjectEntry[] }) {
  const [language, setLanguage] = useState<Language>("es");
  const es = language === "es";
  const index = entries.findIndex(item => item.slug === entry.slug);
  const previous = entries[(index - 1 + entries.length) % entries.length];
  const next = entries[(index + 1) % entries.length];
  return <main className={common.page}>
    <SiteNavigation categoryPage language={language} onLanguageChange={() => setLanguage(current => current === "es" ? "en" : "es")} />
    <div className={s.projectPage}><Link className={s.backLink} href={`/trabajos/${entry.category}`}>← {es ? "Volver a" : "Back to"} {disciplineNames[entry.category][language]}</Link><ProjectPresentation entry={entry} language={language} />
      <nav className={s.projectNavigation} aria-label={es ? "Más proyectos de esta categoría" : "More projects in this category"}><Link href={entryHref(previous)}><small>← {es ? "Proyecto anterior" : "Previous project"}</small><span>{entryTitle(previous, language)}</span></Link><Link href={entryHref(next)}><small>{es ? "Proyecto siguiente" : "Next project"} →</small><span>{entryTitle(next, language)}</span></Link></nav>
      <footer className={s.projectFooter}><Link href={`/trabajos/${entry.category}`}>{es ? "Ver la categoría completa" : "View the full category"}</Link><a href="mailto:vm.valentinamasso@gmail.com">{es ? "Hablemos de tu proyecto" : "Let’s talk about your project"} ↗</a></footer>
    </div>
  </main>;
}
