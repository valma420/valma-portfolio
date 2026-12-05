"use client";

import Image from "next/image";
import Link from "next/link";
import { WebCasePreview } from "./web-case-preview";
import { RevealText, useScrollReveal } from "./scroll-reveal";
import { mediaAspectRatio, projectMedia } from "@/lib/projects/media";
import { FittedText } from "./fitted-text";
import { CroppableImage, ProjectMedia, ProjectMediaGallery } from "./project-media";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Language, PortfolioProject } from "@/lib/projects/types";
import { disciplineNames, projectPeriod } from "@/lib/projects/catalogue";
import styles from "./records.module.css";

export function ProjectCover({ project, priority = false, language = "en", surface = "record" }: {
  project: PortfolioProject; priority?: boolean; language?: Language; surface?: "grid" | "record";
}) {
  const cover = (surface === "record" ? project.covers?.record : undefined) ?? project.covers?.grid;
  const source = cover?.src ?? project.rail.cover ?? (project.layout === "brand-mosaic" ? project.media.gallery[0]?.src : undefined);
  const media = project.category === "branding" ? project.media.gallery.find(item => item.src === source)
    : project.category === "graphic-systems" ? project.media.pieces.find(item => item.src === source) : undefined;
  // A horizontal crop displays the source wider than the visible square.
  const cropWidth = cover?.crop && !cover.renderSrc ? 1 - cover.crop.left - cover.crop.right : 1;
  const sizes = surface === "grid"
    ? `(max-width: 600px) ${Math.ceil(48 / cropWidth)}vw, (max-width: 900px) ${Math.ceil(31 / cropWidth)}vw, (max-width: 1395px) ${Math.ceil(24 / cropWidth)}vw, ${Math.ceil(300 / cropWidth)}px`
    : `(max-width: 700px) ${Math.ceil(52 / cropWidth)}vw, (max-width: 1600px) ${Math.ceil(34 / cropWidth)}vw, ${Math.ceil(544 / cropWidth)}px`;
  if (cover?.renderSrc) return <Image src={cover.renderSrc} alt="" fill sizes={sizes} quality={95} style={{ objectFit: "cover" }} priority={priority} />;
  if (source && cover?.crop) {
    return <span className={styles.croppedCover} style={{ backgroundColor: cover.background }}>
      <CroppableImage src={source} alt="" sizes={sizes} quality={95} unoptimized={media?.unoptimized} crop={cover.crop} priority={priority} />
    </span>;
  }
  if (source) return <Image src={source} alt="" fill sizes={sizes} quality={95} unoptimized={media?.unoptimized} style={{ objectFit: "cover", backgroundColor: cover?.background }} priority={priority} />;
  return <div className={`${styles.typeCover} ${project.category === "ux-ui" ? styles.skyCover : styles.wineCover}`}><small>{disciplineNames[project.category][language]}</small><strong><FittedText>{project.client}</FittedText></strong><span>{projectPeriod(project)}</span></div>;
}

export function ProjectCase({ project, onClose, language = "en" }: { project: PortfolioProject; onClose: () => void; language?: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const es = language === "es";
  const copy = project.translations[language];
  const media = projectMedia({ slug: project.slug, category: project.category, position: 1, project }, language);
  const columns = media.length > 9 ? 6 : media.length > 4 ? 4 : Math.max(1, media.length);
  const mobileColumns = Math.min(columns, media.length > 8 ? 4 : 3);
  const introReveal = useScrollReveal<HTMLDivElement>(styles.caseOverviewIntro, 85);
  const artworkReveal = useScrollReveal<HTMLDivElement>(styles.caseContactSheet, 140);
  const webOverview = project.category === "ux-ui" && !!project.media.webPreview && !media.length;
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
    <header className={styles.caseHeader}><div><h2 id="case-title"><RevealText>{project.client}</RevealText></h2><p>{disciplineNames[project.category][language]} / {projectPeriod(project)}</p></div><button autoFocus type="button" onClick={close} aria-label={es ? "Cerrar caso y volver a los proyectos" : "Close case and return to projects"}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m13 13 22 22m0-22L13 35" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button></header>
    <ProjectMediaGallery items={media} language={language}>
      <div className={`${styles.caseContent} ${styles.caseOverview}`} data-case-overview={webOverview ? "web" : "artwork"}>
        <div {...introReveal}>
          <p>{copy.summary}</p>
          {!!copy.details?.length && <dl>{copy.details.map(detail => <div key={detail.label}>
            <dt>{detail.label}</dt><dd>{detail.value}</dd>
          </div>)}</dl>}
        </div>
        {media.length > 0 && <div {...artworkReveal}
          style={{ ...artworkReveal.style, "--case-cols": columns, "--case-mobile-cols": mobileColumns } as CSSProperties}
          aria-label={es ? "Piezas del proyecto" : "Project artwork"}>
          {media.map(item => <div className={styles.caseCell} key={item.id}
            data-proportioned={item.crop && item.width && item.height ? "" : undefined}
            style={{ "--case-aspect": mediaAspectRatio(item) } as CSSProperties}>
            <ProjectMedia item={item} className={styles.caseThumb} sizes="(max-width: 600px) 32vw, 40vw" />
          </div>)}
        </div>}
        {webOverview && <WebCasePreview project={project} language={language} allowLive={false} />}
      </div>
    </ProjectMediaGallery>
    <footer className={styles.caseControls}><Link href={`/trabajos/${project.category}/${project.slug}`}>{es ? "Abrir página del proyecto" : "Open project page"} ↗</Link></footer>
  </dialog>;
}
