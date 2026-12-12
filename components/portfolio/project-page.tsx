"use client";

import Link from "next/link";
import { useRef } from "react";
import { rememberPortfolioPosition, requestPortfolioReturn, usePortfolioReturn } from "./portfolio-return";
import { disciplineNames, entryTitle, projectHref, type PublishedProjectEntry } from "@/lib/projects/catalogue";
import { SiteNavigation } from "./site-navigation";
import { useLanguage, usePageMetadata } from "./language-provider";
import { ArrowIcon, ProjectPresentation } from "./project-presentation";
import common from "./records.module.css";
import s from "./project-pages.module.css";

export function ProjectPage({ entry, entries }: { entry: PublishedProjectEntry; entries: PublishedProjectEntry[] }) {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  const viewport = useRef<HTMLDivElement>(null);
  const route = projectHref(entry.project);
  const categoryRoute = `/trabajos/${entry.category}`;
  usePortfolioReturn(route, viewport);
  const remember = () => rememberPortfolioPosition(route, viewport.current?.scrollTop ?? 0);
  usePageMetadata(`${entryTitle(entry, language)} — VALMA`);
  const index = entries.findIndex(item => item.slug === entry.slug);
  const previous = entries[(index - 1 + entries.length) % entries.length];
  const next = entries[(index + 1) % entries.length];
  const webOverview = entry.project.category === "ux-ui" && !!entry.project.media.webPreview && !entry.project.media.gallery?.length;
  return <main className={`${common.page} ${s.browsePage} ${s.projectShell}`} data-valma-project>
    <SiteNavigation categoryPage language={language} onLanguageChange={toggleLanguage} />
    <div ref={viewport} className={s.browseScroll} key={entry.slug} onScroll={event => event.currentTarget.toggleAttribute("data-scrolled", event.currentTarget.scrollTop > 4)}>
      <div className={s.projectPage} data-web-overview={webOverview ? "" : undefined}>
        <Link className={s.backLink} href={categoryRoute} scroll={false} onNavigate={() => { remember(); requestPortfolioReturn(categoryRoute); }} aria-label={`${es ? "Volver a" : "Back to"} ${disciplineNames[entry.category][language]}`}><ArrowIcon /></Link>
        <ProjectPresentation key={entry.slug} entry={entry} language={language} />
      </div>
    </div>
    {entries.length > 1 && <nav className={s.projectNavigation} aria-label={es ? "Más proyectos de esta categoría" : "More projects in this category"}>
      <Link href={projectHref(previous.project)} onNavigate={remember} aria-label={`${es ? "Proyecto anterior" : "Previous project"}: ${entryTitle(previous, language)}`}><ArrowIcon /><span>{entryTitle(previous, language)}</span></Link>
      <Link href={projectHref(next.project)} onNavigate={remember} aria-label={`${es ? "Proyecto siguiente" : "Next project"}: ${entryTitle(next, language)}`}><span>{entryTitle(next, language)}</span><ArrowIcon next /></Link>
    </nav>}
  </main>;
}
