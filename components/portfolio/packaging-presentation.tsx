"use client";

import type { BrandingProject, Language } from "@/lib/projects/types";
import { ProjectMedia, useProjectMedia } from "./project-media";
import s from "./project-pages.module.css";

function PackagingArtwork({ index, className = "", sizes = "(max-width: 600px) 100vw, 800px" }: { index: number; className?: string; sizes?: string }) {
  const item = useProjectMedia(`gallery-${index}`);
  return item ? <div className={className}><ProjectMedia item={item} className={s.packagingArtwork} sizes={sizes} /></div> : null;
}

export function PackagingPresentation({ project, language }: { project: BrandingProject; language: Language }) {
  return <section className={s.packagingCase} data-display="packaging" aria-label={language === "es" ? "Diseño de packaging de The Slow Kale" : "The Slow Kale packaging design"}>
    <header className={s.packagingIntro}>
      <div className={s.packagingCopy}>
        <h1>{project.client}</h1>
        <p>{project.translations[language].summary}</p>
      </div>
      <div className={s.packagingLabels}>
        <PackagingArtwork index={0} className={s.juiceLabel} sizes="(max-width: 600px) 55vw, 365px" />
        <PackagingArtwork index={1} className={s.shotLabel} sizes="(max-width: 600px) 40vw, 267px" />
      </div>
    </header>
    <div className={s.packagingGallery}>
      <div className={s.packagingTop}>
        <div className={s.packagingStack}>
          <PackagingArtwork index={2} sizes="(max-width: 600px) 32vw, 425px" />
          <PackagingArtwork index={3} sizes="(max-width: 600px) 32vw, 425px" />
        </div>
        <PackagingArtwork index={4} sizes="(max-width: 600px) 64vw, 811px" />
      </div>
      <div className={s.packagingShots}>
        <PackagingArtwork index={5} sizes="(max-width: 600px) 38vw, 475px" />
        <PackagingArtwork index={6} sizes="(max-width: 600px) 23vw, 294px" />
        <PackagingArtwork index={7} sizes="(max-width: 600px) 36vw, 458px" />
      </div>
      <PackagingArtwork index={8} className={s.packagingLineup} sizes="(max-width: 1392px) 90vw, 1252px" />
    </div>
  </section>;
}
