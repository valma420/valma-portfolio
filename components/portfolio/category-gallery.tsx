"use client";

import Link from "next/link";
import { useState } from "react";
import type { PortfolioProject } from "@/lib/projects/types";
import { ProjectCase, ProjectCover } from "./project-case";
import { SiteNavigation } from "./site-navigation";
import styles from "./records.module.css";

export function CategoryGallery({ title, projects }: { title: string; projects: PortfolioProject[] }) {
  const [open, setOpen] = useState<PortfolioProject | null>(null);
  const [language, setLanguage] = useState<"es" | "en">("es");
  return <main className={`${styles.page} ${styles.categoryPage}`}>
    <SiteNavigation categoryPage language={language} onLanguageChange={() => setLanguage(current => current === "es" ? "en" : "es")} />
    <section className={styles.catalogue} aria-labelledby="category-title"><div className={styles.sectionHeading}><h1 id="category-title">{title}</h1><Link href="/#categories">Volver a las disciplinas</Link></div><div className={styles.projectGrid}>{projects.map(project => <button className={styles.projectTile} type="button" key={project.slug} onClick={() => setOpen(project)} aria-label={`Ver el proyecto ${project.client}`}><div className={styles.tileCover}><ProjectCover project={project} /></div><span>{project.client}</span><small>{project.year}</small></button>)}</div>{projects.length === 0 && <p>Los proyectos de esta disciplina se van a sumar pronto.</p>}</section>
    {open && <ProjectCase project={open} language={language} onClose={() => setOpen(null)} />}
  </main>;
}
