"use client";

import Link from "next/link";
import { useState } from "react";
import type { Language, PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { ProjectCase } from "./project-case";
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
  const [openProject, setOpenProject] = useState<PortfolioProject | null>(null);
  const es = language === "es";

  return (
    <main className={styles.page} id="home">
      <SiteNavigation language={language} onLanguageChange={() => setLanguage(current => current === "es" ? "en" : "es")} />
      <UniverseHero language={language} />
      <div className={styles.firstScreen}>
        <FeaturedRecords records={records} language={language} caseOpen={openProject !== null} onOpen={setOpenProject} />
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

      <DesignerSection language={language} />
      <footer className={styles.footer} id="contact" aria-labelledby="contact-title">
        <div className={styles.footerIntro}><p>{es ? "¿Tenés una idea en mente?" : "Have an idea in mind?"}</p><span>{es ? "Diseño gráfico / digital" : "Graphic / digital design"}</span></div>
        <h2 id="contact-title"><a className={styles.email} href="mailto:vm.valentinamasso@gmail.com"><span>{es ? "Hablemos" : "Let’s talk"}</span><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 86 86 14M14 14h72v72" /></svg></a></h2>
        <div className={styles.footerLinks}><a className={styles.footerMail} href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><nav aria-label={es ? "Redes sociales" : "Social links"}><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance ↗</a><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn ↗</a></nav></div>
        <div className={styles.footerBottom}><span>VALMA / Valentina Massó</span><span>Buenos Aires, Argentina</span><a href="#home">{es ? "Volver arriba" : "Back to top"} ↑</a></div>
      </footer>
      {openProject && <ProjectCase key={openProject.slug} project={openProject} language={language} onClose={() => setOpenProject(null)} />}
    </main>
  );
}
