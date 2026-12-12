"use client";

import { DiagonalArrow } from "./diagonal-arrow";
import type { Language, UxUiProject } from "@/lib/projects/types";
import { ProjectMedia, useProjectMedia } from "./project-media";
import s from "./ux-case-study.module.css";

function Artwork({ index, sizes }: { index: number; sizes: string }) {
  const item = useProjectMedia(`ux-gallery-${index}`);
  return item ? <ProjectMedia item={item} className={s.artwork} sizes={sizes} /> : null;
}

export function UxCaseStudy({ project, language, recordPreview = false }: { project: UxUiProject; language: Language; recordPreview?: boolean }) {
  const gallery = project.media.gallery ?? [];
  const es = language === "es";
  const screenIndices = recordPreview ? [5, 7, 8, 10, 11] : gallery.slice(5).map((_, index) => index + 5);
  return <section className={s.caseStudy} data-display="ux-case-study" aria-label={es ? "Diseño de Green & Go" : "Green & Go design"}>
    {recordPreview ? <div className={s.stackedMosaic}>
      <div className={s.mosaicHalf}>
        <div className={s.mosaicPair}>
          <div style={{ aspectRatio: "611 / 833" }}><Artwork index={0} sizes="90px" /></div>
          <div style={{ aspectRatio: "649 / 838" }}><Artwork index={1} sizes="90px" /></div>
        </div>
        <div style={{ aspectRatio: "1287 / 811" }}><Artwork index={2} sizes="210px" /></div>
      </div>
      <div className={s.mosaicHalf}>
        <div style={{ aspectRatio: "1761 / 1202" }}><Artwork index={3} sizes="210px" /></div>
        <div style={{ aspectRatio: "1752 / 451" }}><Artwork index={4} sizes="210px" /></div>
      </div>
    </div> : <div className={s.mosaic}>
      <div className={s.selection}><Artwork index={0} sizes="(max-width: 600px) 20vw, 250px" /></div>
      <div className={s.fresh}><Artwork index={1} sizes="(max-width: 600px) 20vw, 265px" /></div>
      <div className={s.delivery}><Artwork index={2} sizes="(max-width: 600px) 40vw, 525px" /></div>
      <div className={s.shopping}><Artwork index={3} sizes="(max-width: 600px) 55vw, 718px" /></div>
      <div className={s.greens}><Artwork index={4} sizes="(max-width: 600px) 55vw, 718px" /></div>
    </div>}
    <div className={s.screens} aria-label={es ? "Pantallas de la app" : "App screens"}>
      {screenIndices.map(index => {
        const item = gallery[index];
        return item && <div key={item.src} className={index === 10 ? s.paymentScreen : undefined} style={{ aspectRatio: `${item.width} / ${item.height}` }}><Artwork index={index} sizes="(max-width: 600px) 43vw, 170px" /></div>;
      })}
    </div>
    <nav className={s.links} aria-label={es ? "Enlaces del proyecto" : "Project links"}>
      {project.media.caseStudyUrl && <a href={project.media.caseStudyUrl} target="_blank" rel="noreferrer">{es ? "Ver proyecto completo" : "View full project"} <DiagonalArrow /></a>}
      {project.media.prototypeUrl && <a href={project.media.prototypeUrl} target="_blank" rel="noreferrer">{es ? "Abrir prototipo" : "Open prototype"} <DiagonalArrow /></a>}
    </nav>
  </section>;
}
