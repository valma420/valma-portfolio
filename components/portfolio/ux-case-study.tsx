"use client";

import type { Language, UxUiProject } from "@/lib/projects/types";
import { ProjectMedia, useProjectMedia } from "./project-media";
import s from "./ux-case-study.module.css";

function Artwork({ index, sizes }: { index: number; sizes: string }) {
  const item = useProjectMedia(`ux-gallery-${index}`);
  return item ? <ProjectMedia item={item} className={s.artwork} sizes={sizes} /> : null;
}

export function UxCaseStudy({ project, language }: { project: UxUiProject; language: Language }) {
  const gallery = project.media.gallery ?? [];
  const es = language === "es";
  return <section className={s.caseStudy} data-display="ux-case-study" aria-label={es ? "Diseño de Green & Go" : "Green & Go design"}>
    <div className={s.hero}><Artwork index={0} sizes="(max-width: 600px) 80vw, 560px" /></div>
    <div className={s.mosaic}>
      <div className={s.selection}><Artwork index={1} sizes="(max-width: 600px) 20vw, 250px" /></div>
      <div className={s.fresh}><Artwork index={2} sizes="(max-width: 600px) 20vw, 265px" /></div>
      <div className={s.delivery}><Artwork index={3} sizes="(max-width: 600px) 40vw, 525px" /></div>
      <div className={s.shopping}><Artwork index={4} sizes="(max-width: 600px) 55vw, 718px" /></div>
      <div className={s.greens}><Artwork index={5} sizes="(max-width: 600px) 55vw, 718px" /></div>
    </div>
    <div className={s.screens} aria-label={es ? "Pantallas de la app" : "App screens"}>
      {gallery.slice(6).map((item, index) => <div key={item.src} style={{ aspectRatio: `${item.width} / ${item.height}` }}><Artwork index={index + 6} sizes="(max-width: 600px) 43vw, 170px" /></div>)}
    </div>
    <nav className={s.links} aria-label={es ? "Enlaces del proyecto" : "Project links"}>
      {project.media.caseStudyUrl && <a href={project.media.caseStudyUrl} target="_blank" rel="noreferrer">{es ? "Ver proyecto completo" : "View full project"} ↗</a>}
      {project.media.prototypeUrl && <a href={project.media.prototypeUrl} target="_blank" rel="noreferrer">{es ? "Abrir prototipo" : "Open prototype"} ↗</a>}
    </nav>
  </section>;
}
