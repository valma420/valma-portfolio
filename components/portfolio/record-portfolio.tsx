"use client";

import { DiagonalArrow } from "./diagonal-arrow";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { ProjectCase } from "./project-case";
import { FeaturedRecords } from "./featured-records";
import { SiteNavigation } from "./site-navigation";
import { useLanguage, usePageMetadata } from "./language-provider";
import { DesignerSection } from "./designer-section";
import { UniverseHero } from "./universe-hero";
import { RevealText, useScrollReveal } from "./scroll-reveal";
import styles from "./records.module.css";
import { rememberPortfolioPosition, usePortfolioReturn } from "./portfolio-return";
import { disciplineNames } from "@/lib/projects/catalogue";

export function RecordPortfolio({ projects }: { projects: PortfolioProject[] }) {
  const featured = projects.filter((project) => project.featured);
  const records = featured.length ? featured : projects;
  const { language, toggleLanguage } = useLanguage();
  const [openProject, setOpenProject] = useState<PortfolioProject | null>(null);
  const casePosition = useRef<{ x: number; y: number } | null>(null);
  usePortfolioReturn("/");
  useLayoutEffect(() => {
    if (openProject || !casePosition.current) return;
    const { x, y } = casePosition.current;
    casePosition.current = null;
    window.scrollTo({ left: x, top: y, behavior: "instant" });
  }, [openProject]);
  const es = language === "es";
  const wristbands = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const group = wristbands.current;
    if (!group || typeof IntersectionObserver === "undefined") return;
    group.dataset.bandsArmed = "true";
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .8) continue;
        (entry.target as HTMLElement).dataset.bandIn = "true";
        observer.unobserve(entry.target);
      }
    }, { threshold: .8, rootMargin: "0px 0px -64px 0px" });
    for (const link of group.children) observer.observe(link);
    return () => {
      observer.disconnect();
      delete group.dataset.bandsArmed;
    };
  }, []);
  const footerIntro = useScrollReveal<HTMLDivElement>(styles.footerIntro, 35);
  const footerLinks = useScrollReveal<HTMLDivElement>(styles.footerLinks, 120, "rise", 12);
  usePageMetadata(es ? "VALMA — Portfolio de diseño gráfico" : "VALMA — Graphic Design Portfolio", es ? "Portfolio de diseño gráfico de Valentina Massó." : "Valentina Massó’s graphic design portfolio.");

  return (
    <main className={styles.page} id="home">
      <SiteNavigation language={language} onLanguageChange={toggleLanguage} />
      <UniverseHero language={language} />
      <div className={styles.firstScreen}>
        <FeaturedRecords records={records} language={language} caseOpen={openProject !== null} onOpen={(project, position) => { casePosition.current = position; setOpenProject(project); }} />
      </div>

      <section className={styles.categoryAccess} id="categories" aria-labelledby="categories-title">
        <h2 id="categories-title"><RevealText>{es ? "Mi trabajo" : "My work"}</RevealText></h2>
        <div ref={wristbands} className={styles.wristbands}>
          {(["social-media", "branding", "ux-ui", "graphic-systems"] as ProjectCategory[]).map((category, i) => <Link className={`${styles.wristband} ${i % 2 ? styles.wristbandWine : styles.wristbandSky}`} href={`/trabajos/${category}`} onNavigate={() => rememberPortfolioPosition("/", window.scrollY)} key={category} aria-label={`${es ? "Ver todos los proyectos de" : "View all projects in"} ${disciplineNames[category][language]}`}>
            <span className={styles.wristbandClosure} aria-hidden="true" />
            <span className={styles.wristbandBody}><span className={styles.wristbandGlobe} aria-hidden="true" /><span className={styles.wristbandTitle} lang="en">{disciplineNames[category][language]}</span><span className={styles.wristbandGlobe} aria-hidden="true" /></span>
            <span className={styles.wristbandTab} aria-hidden="true">{[0, 1, 2].map(n => <svg viewBox="0 0 26 16" key={n}><path d="M3 8h19M17 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth=".8" /></svg>)}</span>
          </Link>)}
        </div>
      </section>

      <DesignerSection language={language} />
      <footer className={styles.footer} id="contact" aria-labelledby="contact-title">
        <div {...footerIntro}><p>{es ? "¿Tenés una idea en mente?" : "Have an idea in mind?"}</p></div>
        <h2 id="contact-title"><Link className={styles.email} href="/contacto"><RevealText>{es ? "Hablemos" : "Let’s talk"}</RevealText><span className={styles.contactArrow} aria-hidden="true" /></Link></h2>
        <div className={styles.footerSpacer} aria-hidden="true" />
        <div {...footerLinks}><a className={styles.footerMail} href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><nav aria-label={es ? "Redes sociales" : "Social links"}><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram <DiagonalArrow /></a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance <DiagonalArrow /></a><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn <DiagonalArrow /></a></nav></div>
      </footer>
      {openProject && <ProjectCase key={openProject.slug} project={openProject} language={language} onClose={() => setOpenProject(null)} />}
    </main>
  );
}
