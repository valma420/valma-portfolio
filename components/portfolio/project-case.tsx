"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Language, PortfolioProject } from "@/lib/projects/types";
import styles from "./records.module.css";

export function ProjectCover({ project, priority = false, language = "es" }: { project: PortfolioProject; priority?: boolean; language?: Language }) {
  const source = project.slug === "vicio" ? "/projects/vicio/feed-10.jpg" : project.rail.cover ?? (project.layout === "brand-mosaic" ? project.media.gallery[0]?.src : undefined);
  if (source) return <Image src={source} alt={project.translations[language].coverAlt ?? `Tapa del proyecto ${project.client}`} fill sizes="(max-width: 700px) 72vw, 450px" priority={priority} />;
  return <div className={`${styles.typeCover} ${project.category === "ux-ui" ? styles.skyCover : styles.wineCover}`}><small>{project.category === "ux-ui" ? "UX/UI" : "Gráfica"}</small><strong>{project.client}</strong><span>{project.year}</span></div>;
}

type Slide = { kind: "intro" } | { kind: "media"; label: string; images: Array<{ src: string; alt: string }>; stories?: boolean } | { kind: "screen"; index: number } | { kind: "graphic"; index: number };

function caseSlides(project: PortfolioProject, language: Language): Slide[] {
  const slides: Slide[] = [{ kind: "intro" }];
  const copy = project.translations[language];
  if (project.layout === "feed-and-stories") {
    for (let i = 0; i < project.media.feed.length; i += 3) slides.push({ kind: "media", label: `Feed / ${i + 1}–${Math.min(i + 3, project.media.feed.length)}`, images: project.media.feed.slice(i, i + 3).map((src, j) => ({ src, alt: copy.feedAlts?.[i + j] ?? `Publicación ${i + j + 1} de ${project.client}` })) });
    if (project.media.stories.length) slides.push({ kind: "media", label: "Stories", stories: true, images: project.media.stories.map((src, i) => ({ src, alt: copy.storyAlts?.[i] ?? `Historia ${i + 1} de ${project.client}` })) });
  } else if (project.layout === "brand-mosaic") {
    project.media.gallery.forEach((item, i) => slides.push({ kind: "media", label: copy.galleryAlts?.[i] ?? project.client, images: [{ src: item.src, alt: copy.galleryAlts?.[i] ?? `Aplicación de ${project.client}` }] }));
  } else if (project.layout === "responsive-prototype") {
    copy.screens?.forEach((_, index) => slides.push({ kind: "screen", index }));
  } else project.media.pieces.forEach((_, index) => slides.push({ kind: "graphic", index }));
  return slides;
}

export function ProjectCase({ project, onClose, language = "es" }: { project: PortfolioProject; onClose: () => void; language?: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const slides = caseSlides(project, language);
  const slide = slides[index];
  const copy = project.translations[language];

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, []);

  function move(direction: number) {
    setIndex((current) => Math.max(0, Math.min(slides.length - 1, current + direction)));
    content.current?.scrollTo({ top: 0 });
  }

  function close() {
    dialog.current?.close();
    onClose();
  }

  return <dialog ref={dialog} className={styles.dialog} aria-labelledby="case-title" onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close(); } }} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }}>
    <header className={styles.caseHeader}><div><h2 id="case-title">{project.client}</h2><p>{project.year}</p></div><button autoFocus type="button" onClick={close} aria-label="Cerrar caso y volver a los proyectos"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m13 13 22 22m0-22L13 35" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button></header>
    <div className={styles.caseContent} ref={content}>
      {slide.kind === "intro" && <div className={styles.caseIntro}><div><p className={styles.caseSummary}>{copy.summary}</p><dl>{copy.details.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>{copy.body.split(/\n\s*\n/).filter((paragraph) => paragraph.trim() && !paragraph.startsWith("#")).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div><div className={styles.introCover}><ProjectCover project={project} language={language} priority /></div></div>}
      {slide.kind === "media" && <><p className={styles.slideLabel}>{slide.label}</p><div className={`${styles.mediaGrid} ${slide.stories ? styles.stories : ""}`} style={{ "--pieces": slide.images.length } as React.CSSProperties}>{slide.images.map((image) => <div className={styles.mediaPiece} key={image.src}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 85vw, 70vw" /></div>)}</div></>}
      {slide.kind === "screen" && <div className={styles.screenSlide}><p>{project.layout === "responsive-prototype" ? project.media.appDomain : ""}</p><div className={styles.screenMockup}><span>{copy.screens?.[slide.index].eyebrow}</span><h3>{copy.screens?.[slide.index].title}</h3><p>{copy.screens?.[slide.index].copy}</p>{index < slides.length - 1 && <button type="button" onClick={() => move(1)}>{copy.screens?.[slide.index].action}</button>}</div></div>}
      {slide.kind === "graphic" && project.layout === "graphic-carousel" && <div className={styles.graphicSlide}>{project.media.pieces[slide.index].src ? <Image src={project.media.pieces[slide.index].src!} alt={copy.pieces?.[slide.index].title ?? project.client} fill sizes="80vw" /> : <><small>{copy.pieces?.[slide.index].meta}</small><strong>{copy.pieces?.[slide.index].title}</strong><span>{project.client}</span></>}</div>}
    </div>
    <footer className={styles.caseControls}><span aria-live="polite">{index + 1} / {slides.length}</span><div><button type="button" onClick={() => move(-1)} disabled={index === 0} aria-label="Slide anterior"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M38 24H9m11-11L9 24l11 11" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button><button type="button" onClick={() => move(1)} disabled={index === slides.length - 1} aria-label="Slide siguiente"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24h29M27 13l11 11-11 11" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button></div></footer>
  </dialog>;
}
