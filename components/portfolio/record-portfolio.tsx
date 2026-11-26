"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Language, PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { ProjectCase, ProjectCover } from "./project-case";
import { FeaturedRecords } from "./featured-records";
import { SiteNavigation } from "./site-navigation";
import { DesignerSection } from "./designer-section";
import { UniverseHero } from "./universe-hero";
import styles from "./records.module.css";

const categoryNames: Record<ProjectCategory, string> = {
  "social-media": "Social Media", branding: "Branding", "ux-ui": "UX/UI", "graphic-systems": "Gráfica",
};

export function RecordPortfolio({ projects }: { projects: PortfolioProject[] }) {
  const featured = projects.filter((project) => project.featured);
  const records = featured.length ? featured : projects;
  const [language, setLanguage] = useState<Language>("es");
  const [busy, setBusy] = useState(false);
  const [openProject, setOpenProject] = useState<PortfolioProject | null>(null);
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const returnFocus = useRef<HTMLElement | null>(null);
  const es = language === "es";
  const visibleProjects = filter === "all" ? projects : projects.filter((item) => item.category === filter);

  function openCase(item: PortfolioProject) {
    if (busy) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpenProject(item);
  }

  function closeCase() {
    setOpenProject(null);
    returnFocus.current?.focus({ preventScroll: true });
  }

  return (
    <main className={styles.page} id="home">
      <SiteNavigation language={language} onLanguageChange={() => setLanguage(current => current === "es" ? "en" : "es")} />
      <UniverseHero />
      <div className={styles.firstScreen}>
        <FeaturedRecords records={records} language={language} caseOpen={openProject !== null} onOpen={item => { setOpenProject(item); }} onBusyChange={setBusy} />
      </div>

      <section className={styles.categoryAccess} id="categories" aria-labelledby="categories-title">
        <h2 id="categories-title">My work</h2>
        <div className={styles.wristbands}>
          {(["social-media", "branding", "ux-ui", "graphic-systems"] as ProjectCategory[]).map((category, i) => <Link className={`${styles.wristband} ${i % 2 ? styles.wristbandWine : styles.wristbandSky}`} href={`/trabajos/${category}`} key={category} aria-label={`Ver todos los proyectos de ${categoryNames[category]}`}>
            <span className={styles.wristbandClosure} aria-hidden="true" />
            <span className={styles.wristbandBody}><span className={styles.wristbandGlobe} aria-hidden="true" /><span className={styles.wristbandTitle}>{categoryNames[category]}</span><span className={styles.wristbandGlobe} aria-hidden="true" /></span>
            <span className={styles.wristbandTab} aria-hidden="true">{[0, 1, 2].map(n => <svg viewBox="0 0 26 16" key={n}><path d="M3 8h19M17 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth=".8" /></svg>)}</span>
          </Link>)}
        </div>
      </section>

      <section className={styles.catalogue} id="work" aria-labelledby="work-title">
        <div className={styles.sectionHeading}><h2 id="work-title">{es ? "Todos los proyectos" : "All projects"}</h2><div className={styles.filters} aria-label="Filtrar por disciplina"><button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>{es ? "Todos" : "All"}</button>{(Object.keys(categoryNames) as ProjectCategory[]).filter((category) => projects.some((item) => item.category === category)).map((category) => <button type="button" aria-pressed={filter === category} onClick={() => setFilter(category)} key={category}>{categoryNames[category]}</button>)}</div></div>
        <div className={styles.projectGrid}>{visibleProjects.map((item) => <button className={styles.projectTile} type="button" key={item.slug} onClick={() => openCase(item)} disabled={busy} aria-label={`Ver el proyecto ${item.client}`}><div className={styles.tileCover}><ProjectCover project={item} language={language} /></div><span>{item.client}</span><small>{categoryNames[item.category]} / {item.year}</small></button>)}</div>
      </section>

      <DesignerSection language={language} />
      <footer className={styles.footer} id="contact"><p>{es ? "¿Tenés una idea en mente?" : "Have an idea in mind?"}</p><a className={styles.email} href="mailto:vm.valentinamasso@gmail.com">{es ? "Hablemos." : "Let’s talk."}</a><div><a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a><span>Buenos Aires, Argentina</span></div></footer>
      {openProject && <ProjectCase key={openProject.slug} project={openProject} language={language} onClose={closeCase} />}
    </main>
  );
}
