"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { categoryProjectEntries, disciplineNames, entryTitle, projectHref, projectPeriod } from "@/lib/projects/catalogue";
import { rememberPortfolioPosition, requestPortfolioReturn, usePortfolioReturn } from "./portfolio-return";
import { ArrowIcon } from "./project-presentation";
import { SiteNavigation } from "./site-navigation";
import { useLanguage, usePageMetadata } from "./language-provider";
import { RevealText } from "./scroll-reveal";
import { FittedText } from "./fitted-text";
import { ProjectCover } from "./project-case";
import styles from "./records.module.css";
import s from "./project-pages.module.css";

export function CategoryGallery({ category, projects }: { category: ProjectCategory; projects: PortfolioProject[] }) {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  usePageMetadata(`${disciplineNames[category][language]} — VALMA`);
  const entries = categoryProjectEntries(projects, category);
  const grid = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const route = `/trabajos/${category}`;
  usePortfolioReturn(route, viewport);

  useEffect(() => {
    const element = grid.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    element.dataset.cardsArmed = "true";
    const positions = new Map(Array.from(element.children, (child, index) => [child, index]));
    let nextStart = 0;
    const observer = new IntersectionObserver(batch => {
      const visible = batch.filter(entry => entry.isIntersecting && entry.intersectionRatio >= .33)
        .sort((a, b) => (positions.get(a.target) ?? 0) - (positions.get(b.target) ?? 0));
      const now = performance.now();
      if (visible.length) nextStart = Math.max(now, nextStart);
      for (const entry of visible) {
        const card = entry.target as HTMLElement;
        card.style.setProperty("--card-delay", `${Math.min(1100, nextStart - now)}ms`);
        card.dataset.cardIn = "true";
        nextStart += 190;
        observer.unobserve(card);
      }
    }, { threshold: .33 });
    for (const item of positions.keys()) observer.observe(item);
    return () => {
      observer.disconnect();
      delete element.dataset.cardsArmed;
    };
  }, [category]);
  return <main className={`${styles.page} ${s.browsePage}`}>
    <SiteNavigation categoryPage language={language} onLanguageChange={toggleLanguage} />
    <div ref={viewport} className={s.browseScroll} key={category} onScroll={event => event.currentTarget.toggleAttribute("data-scrolled", event.currentTarget.scrollTop > 4)}>
      <section className={s.category} aria-labelledby="category-title">
        <header className={s.categoryHeading}>
          <Link className={s.backLink} href="/" scroll={false} onNavigate={() => requestPortfolioReturn("/", "categories")} aria-label={es ? "Volver a las disciplinas" : "Back to disciplines"}><ArrowIcon /></Link>
          <h1 id="category-title"><RevealText>{disciplineNames[category][language]}</RevealText></h1>
        </header>
        <div ref={grid} className={s.categoryGrid}>{entries.map(entry =>
          <div className={s.categoryReveal} key={entry.slug}>
            <Link className={s.categoryCard} href={projectHref(entry.project)} onNavigate={() => rememberPortfolioPosition(route, viewport.current?.scrollTop ?? 0)}>
              <span className={s.coverFrame}><span className={s.projectCover}><ProjectCover project={entry.project} language={language} surface="grid" /></span></span>
              <div className={s.cardCaption}>
                <h2><FittedText>{entryTitle(entry, language)}</FittedText></h2>
                <p>{projectPeriod(entry.project)}</p><span className={s.cardArrow}><ArrowIcon next /></span>
              </div>
            </Link>
          </div>
        )}</div>
      </section>
    </div>
  </main>;
}
