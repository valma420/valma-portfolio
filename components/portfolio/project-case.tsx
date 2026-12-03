"use client";

import Image from "next/image";
import Link from "next/link";
import { ProjectPresentation } from "./project-presentation";
import { FittedText } from "./fitted-text";
import { useEffect, useRef } from "react";
import type { Language, PortfolioProject } from "@/lib/projects/types";
import { disciplineNames, projectPeriod } from "@/lib/projects/catalogue";
import styles from "./records.module.css";

export function ProjectCover({ project, priority = false, language = "en" }: { project: PortfolioProject; priority?: boolean; language?: Language }) {
  const source = project.slug === "vicio" ? "/projects/vicio/feed-10.jpg" : project.rail.cover ?? (project.layout === "brand-mosaic" ? project.media.gallery[0]?.src : undefined);
  const coverMedia = project.category === "branding" ? project.media.gallery.find(item => item.src === source) : project.category === "graphic-systems" ? project.media.pieces.find(item => item.src === source) : undefined;
  const unoptimized = coverMedia?.unoptimized;
  if (source) return <Image src={source} alt={project.translations[language].coverAlt ?? `${language === "es" ? "Tapa del proyecto" : "Project cover for"} ${project.client}`} fill sizes="(max-width: 700px) 72vw, 450px" quality={90} unoptimized={unoptimized} style={{ objectFit: coverMedia?.fit ?? "cover", backgroundColor: coverMedia?.background }} priority={priority} />;
  return <div className={`${styles.typeCover} ${project.category === "ux-ui" ? styles.skyCover : styles.wineCover}`}><small>{disciplineNames[project.category][language]}</small><strong><FittedText>{project.client}</FittedText></strong><span>{projectPeriod(project)}</span></div>;
}

export function ProjectCase({ project, onClose, language = "en" }: { project: PortfolioProject; onClose: () => void; language?: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const es = language === "es";
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, []);
  function close() { dialog.current?.close(); onClose(); }
  return <dialog ref={dialog} className={styles.dialog} aria-labelledby="case-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
  }}>
    <header className={styles.caseHeader}><div><h2 id="case-title">{project.client}</h2><p>{projectPeriod(project)}</p></div><button autoFocus type="button" onClick={close} aria-label={es ? "Cerrar caso y volver a los proyectos" : "Close case and return to projects"}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m13 13 22 22m0-22L13 35" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button></header>
    <div className={styles.caseContent}><ProjectPresentation entry={{ slug: project.slug, category: project.category, position: 1, project }} language={language} overlay /></div>
    <footer className={styles.caseControls}><Link href={`/trabajos/${project.category}/${project.slug}`}>{es ? "Abrir página del proyecto" : "Open project page"} ↗</Link><button type="button" onClick={close}>{es ? "Volver a los discos" : "Back to records"}</button></footer>
  </dialog>;
}
