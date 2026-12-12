"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { disciplineNames, entryTitle, projectPeriod, type ProjectEntry } from "@/lib/projects/catalogue";
import { entryPresentation } from "@/lib/projects/presentation";
import { mediaAspectRatio, projectMedia } from "@/lib/projects/media";
import { ProjectMedia, ProjectMediaGallery, useProjectGalleryOpen, useProjectMedia } from "./project-media";
import type { BrandGalleryImage, BrandingProject, Language } from "@/lib/projects/types";
import { FittedText } from "./fitted-text";
import { PackagingPresentation } from "./packaging-presentation";
import { UxCaseStudy } from "./ux-case-study";
import { WebCasePreview } from "./web-case-preview";
import { RevealText, ScrollReveal, useScrollReveal } from "./scroll-reveal";
import s from "./project-pages.module.css";

export function ArrowIcon({ next = false }: { next?: boolean }) {
  return <span className={`${s.arrowIcon} ${next ? s.arrowNext : ""}`} aria-hidden="true" />;
}

export function MediaPlaceholder({ label, className = "", language = "en", video = false, mediaId, tabIndex, onAspectRatio, inlinePlayback, sizes, original }: { label: string; className?: string; language?: Language; video?: boolean; mediaId?: string; tabIndex?: number; onAspectRatio?: (ratio: number) => void; inlinePlayback?: boolean; sizes?: string; original?: boolean }) {
  const item = useProjectMedia(mediaId);
  if (item) return <ProjectMedia item={item} className={`${s.mediaSlot} ${className}`} tabIndex={tabIndex} onAspectRatio={onAspectRatio} inlinePlayback={inlinePlayback} sizes={sizes} original={original} />;
  const hint = video ? (language === "es" ? "Video por sumar" : "Video to add") : (language === "es" ? "Imagen por sumar" : "Image to add");
  return <div className={`${s.placeholder} ${className}`} data-placeholder="media"><span>{label}</span><small>{hint}</small><i aria-hidden="true" /></div>;
}

const storyInterval = 3_000;

function useStoryPlayback(ref: RefObject<HTMLDivElement | null>, enabled: boolean, index: number, advance: () => void, videoPlaying = false) {
  const reduceMotion = useReducedMotion();
  const galleryOpen = useProjectGalleryOpen();
  const [visible, setVisible] = useState(false);
  const playing = enabled && !reduceMotion;
  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25), { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, ref]);
  useEffect(() => {
    if (!enabled || !playing || !visible || galleryOpen || videoPlaying) return;
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!document.hidden) timer = window.setTimeout(advance, storyInterval);
    };
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [enabled, playing, visible, galleryOpen, videoPlaying, index, advance]);
  return playing && visible && !galleryOpen && !videoPlaying;
}

function Controls({ index, total, onMove, previous, next, spread = false, previousDisabled = false, nextDisabled = false, autoAdvancing = false }: { index?: number; total?: number; onMove: (direction: number) => void; previous: string; next: string; spread?: boolean; previousDisabled?: boolean; nextDisabled?: boolean; autoAdvancing?: boolean }) {
  return <div className={`${s.controls} ${spread ? s.spreadControls : ""}`}>
    <button type="button" onClick={() => onMove(-1)} disabled={previousDisabled} aria-label={previous}><ArrowIcon /></button>
    {index !== undefined && total !== undefined && <span aria-live={autoAdvancing ? "off" : "polite"}>{index + 1} / {total}</span>}
    <button type="button" onClick={() => onMove(1)} disabled={nextDisabled} aria-label={next}><ArrowIcon next /></button>

  </div>;
}

function PhoneFrame({ label, language, video = false, ux = false, mediaId }: { label: string; language: Language; video?: boolean; ux?: boolean; mediaId?: string }) {
  const item = useProjectMedia(mediaId);
  const [size, setSize] = useState<{ src?: string; ratio: number }>({ ratio: 9 / 16 });
  const ratio = size.src === item?.src ? size.ratio : 9 / 16;
  return <div className={`${s.phone} ${ux ? s.uxPhone : s.socialPhone}`} style={!ux ? { "--phone-screen-ratio": ratio } as CSSProperties : undefined}><div className={s.phoneNotch} aria-hidden="true" /><MediaPlaceholder label={label} language={language} video={video} mediaId={mediaId} className={s.phoneMedia} inlinePlayback={!ux} onAspectRatio={!ux ? value => setSize({ src: item?.src, ratio: value }) : undefined} /></div>;
}

function PhoneGallery({ labels, language, video = false, ux = false, mediaPrefix, groups }: { labels: string[]; language: Language; video?: boolean; ux?: boolean; mediaPrefix?: string; groups?: number[][] }) {
  const [index, setIndex] = useState(0);
  const es = language === "es";
  const columns = groups ?? labels.map((_, i) => [i]);
  const visible = Math.min(4, columns.length);
  const lastIndex = columns.length - visible;
  const galleryRef = useRef<HTMLDivElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const advance = useCallback(() => setIndex(value => value >= lastIndex ? 0 : value + 1), [lastIndex]);
  const autoAdvancing = useStoryPlayback(galleryRef, mediaPrefix === "story" && lastIndex > 0, index, advance, videoPlaying);
  const shown = columns.slice(index, index + visible);
  const stacked = columns.some(group => group.length > 1);
  const centeredReels = mediaPrefix === "reel" && labels.length < 4;
  const rowStyle = stacked || centeredReels ? {
    ...(centeredReels ? { "--reel-count": shown.length } : {}),
    ...(stacked ? {
    "--reel-columns": shown.map(group => group.length > 1 ? "minmax(0, 1.65fr)" : "minmax(0, 1fr)").join(" "),
    "--reel-mobile-columns": shown.map(group => group.length > 1 ? "minmax(264px, 1.65fr)" : "minmax(160px, 1fr)").join(" "),
    } : {}),
  } as CSSProperties : undefined;
  const move = (by: number) => {
    setVideoPlaying(false);
    setIndex(value => Math.min(lastIndex, Math.max(0, value + by)));
  };
  return <div className={s.phoneGallery} ref={galleryRef} onPlayCapture={mediaPrefix === "story" ? () => setVideoPlaying(true) : undefined} onPauseCapture={mediaPrefix === "story" ? () => setVideoPlaying(false) : undefined} onEndedCapture={mediaPrefix === "story" ? () => setVideoPlaying(false) : undefined}>
    <div className={`${s.phoneRow} ${ux ? s.uxPhoneRow : ""} ${stacked ? s.mixedReelRow : ""}`} style={rowStyle} data-centered-reels={centeredReels || undefined} aria-live={autoAdvancing ? "off" : "polite"}>{shown.map(group => group.length > 1
      ? <div key={group.join("-")} className={s.reelStack} data-reel-stack>{group.map(i => <MediaPlaceholder key={i} label={labels[i]} language={language} video mediaId={`${mediaPrefix}-${i}`} inlinePlayback className={s.stackedReel} />)}</div>
      : <PhoneFrame key={mediaPrefix ? `${mediaPrefix}-${group[0]}` : labels[group[0]]} label={labels[group[0]]} language={language} video={video} ux={ux} mediaId={mediaPrefix ? `${mediaPrefix}-${group[0]}` : undefined} />)}</div>
    {lastIndex > 0 && <Controls onMove={move} spread previous={es ? "Pantallas anteriores" : "Previous screens"} next={es ? "Pantallas siguientes" : "Next screens"} previousDisabled={index === 0} nextDisabled={index === lastIndex} autoAdvancing={autoAdvancing} />}
  </div>;
}

function Feed({ count, language }: { count: number; language: Language }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [firstRow, setFirstRow] = useState(0);
  const reduce = useReducedMotion();
  const es = language === "es";
  const lastRow = Math.max(0, Math.ceil(count / 3) - 3);
  function rowHeight() {
    const sequence = viewport.current?.firstElementChild;
    const tile = sequence?.firstElementChild;
    return sequence && tile ? tile.getBoundingClientRect().height + parseFloat(getComputedStyle(sequence).rowGap) : 1;
  }
  function move(by: number) {
    const row = Math.min(lastRow, Math.max(0, firstRow + by));
    viewport.current?.scrollTo({ top: row * rowHeight(), behavior: reduce ? "auto" : "smooth" });
  }
  return <div className={s.feed}>
    <div ref={viewport} className={s.feedViewport} data-scrollable={count > 9} tabIndex={count > 9 ? 0 : undefined} role="region" aria-label={es ? "Vista previa de las publicaciones" : "Feed preview"} onScroll={() => setFirstRow(Math.min(lastRow, Math.max(0, Math.round((viewport.current?.scrollTop ?? 0) / rowHeight()))))}>
      <div className={s.feedSequence}>{Array.from({ length: count }, (_, i) => <div className={s.feedTile} key={i}><MediaPlaceholder label={`${es ? "Publicación" : "Post"} ${String(i + 1).padStart(2, "0")}`} className={s.feedPost} mediaId={`feed-${i}`} language={language} /></div>)}</div>
    </div>
    {count > 9 && <div className={s.controls}>
      <button type="button" onClick={() => move(-1)} disabled={firstRow === 0} aria-label={es ? "Fila anterior de publicaciones" : "Previous row of posts"}><ArrowIcon /></button>
      <span aria-live="polite">{firstRow * 3 + 1}–{Math.min((firstRow + 3) * 3, count)} / {count}</span>
      <button type="button" onClick={() => move(1)} disabled={firstRow === lastRow} aria-label={es ? "Fila siguiente de publicaciones" : "Next row of posts"}><ArrowIcon next /></button>
    </div>}
  </div>;
}

function StoryColumn({ count, language }: { count: number; language: Language }) {
  const [story, setStory] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);
  const es = language === "es";
  const advance = useCallback(() => setStory(value => (value + 1) % count), [count]);
  const autoAdvancing = useStoryPlayback(storyRef, count > 1, story, advance, videoPlaying);
  const move = (by: number) => {
    setVideoPlaying(false);
    setStory(value => (value + by + count) % count);
  };
  return <div className={s.storyColumn} ref={storyRef} onPlayCapture={() => setVideoPlaying(true)} onPauseCapture={() => setVideoPlaying(false)} onEndedCapture={() => setVideoPlaying(false)}>
    <PhoneFrame label={`${es ? "Historia" : "Story"} ${story + 1}`} language={language} mediaId={`story-${story}`} />
    {count > 1 && <Controls index={story} total={count} onMove={move} previous={es ? "Historia anterior" : "Previous story"} next={es ? "Historia siguiente" : "Next story"} autoAdvancing={autoAdvancing} />}
  </div>;
}

function SocialDisplay({ entry, language }: { entry: ProjectEntry; language: Language }) {
  const es = language === "es";
  const project = entry.project?.category === "social-media" ? entry.project : null;
  const mode = entryPresentation(entry);
  const posts = mode.startsWith("posts");
  const stories = mode.includes("stories");
  const reels = mode.includes("reels");
  const storyCount = project?.media.stories.length || 4;
  const heading = posts ? (stories ? (es ? "Publicaciones e historias" : "Feed and stories") : (es ? "Publicaciones" : "Feed")) : (stories ? (es ? "Historias" : "Stories") : "Reels");
  return <div className={s.socialSections} data-display="social">
    <section className={s.displaySection} aria-label={heading}>
      <div className={s.displayHeading}><h2>{heading}</h2></div>
      {posts ? <div className={s.socialDisplay} data-paired={stories}>
        <Feed count={project?.media.feed.length || 12} language={language} />
        {stories && <StoryColumn count={storyCount} language={language} />}
      </div> : <PhoneGallery labels={Array.from({ length: stories ? storyCount : project?.media.reels?.length || 4 }, (_, i) => stories ? `${es ? "Historia" : "Story"} ${i + 1}` : `REEL ${i + 1}`)} language={language} video={!stories && reels} mediaPrefix={stories ? "story" : "reel"} groups={!stories ? project?.media.reelGroups?.map(group => group.map(src => project.media.reels!.indexOf(src))) : undefined} />}
    </section>
    {(posts || stories) && reels && <section className={s.displaySection} aria-label="Reels"><div className={s.displayHeading}><h2>Reels</h2></div><PhoneGallery labels={Array.from({ length: project?.media.reels?.length || 4 }, (_, i) => `REEL ${i + 1}`)} language={language} video mediaPrefix="reel" groups={project?.media.reelGroups?.map(group => group.map(src => project.media.reels!.indexOf(src)))} /></section>}
  </div>;
}

type ArtworkTile = Pick<BrandGalleryImage, "width" | "height" | "row" | "rowWidth" | "crop"> & { key: string; mediaId: string; label: string };

// Column spans in a 24-column mobile grid. Each visual row fills the width;
// the desktop row metadata and the artwork's reading order remain unchanged.
const mobileArtworkSpans: Partial<Record<string, number[]>> = {
  "mulholland-dr": [16, 8],
  "kit-esoterico": [12, 12, 12, 12, 12, 12],
  "press-kit-milo-j": [8, 8, 8, 8, 8, 8],
};

// Keep the mobile pairings, but derive each tile's width from its native aspect
// ratio so every image in the row can meet the same height without cropping.
const mobileBrandRowCounts: Partial<Record<string, number[]>> = {
  "akdemia-branding": [3, 2, 4],
  "el-faraon-branding": [2, 2, 5],
  "vnt-agencia": [2, 2, 4],
};

function ArtworkRows({ items, language, slug, recordPreview }: { items: ArtworkTile[]; language: Language; slug: string; recordPreview?: boolean }) {
  const spans = mobileArtworkSpans[slug];
  const mobileSpans = spans?.length === items.length ? spans : undefined;
  const rows = new Map<number, number[]>();
  items.forEach((item, i) => {
    const row = item.row ?? Math.floor(i / 3) + 1;
    rows.set(row, [...(rows.get(row) ?? []), i]);
  });
  const counts = mobileBrandRowCounts[slug];
  const mobileRows: ArtworkTile[][] = [];
  if (counts?.reduce((sum, count) => sum + count, 0) === items.length) {
    let offset = 0;
    for (const count of counts) {
      mobileRows.push(items.slice(offset, offset + count));
      offset += count;
    }
  }
  const sheetRatio = 1 / [...rows.values()].reduce((height, indices) =>
    height + 1 / indices.reduce((sum, i) => sum + mediaAspectRatio(items[i]), 0), 0);
  return <>
    {mobileRows.length > 0 && <div className={s.mobileBrandGrid}>
      {mobileRows.map(row => {
        const total = row.reduce((sum, item) => sum + mediaAspectRatio(item), 0);
        return <div className={s.mobileBrandRow} key={row[0].key} style={{
          "--mobile-row-ratio": total,
          "--mobile-row-gaps": `${(row.length - 1) * 8}px`,
        } as CSSProperties}>
          {row.map(item => {
            const ratio = mediaAspectRatio(item);
            return <div key={item.key} className={s.mobileBrandTile} style={{ flex: `${ratio} 1 0` }}>
              <MediaPlaceholder label={item.label} language={language} className={s.brandArtwork} mediaId={item.mediaId} sizes={`${Math.ceil(100 * ratio / total)}vw`} original={recordPreview && slug === "vnt-agencia"} />
            </div>;
          })}
        </div>;
      })}
    </div>}
    <div className={s.brandGrid} data-has-mobile-brand-grid={mobileRows.length > 0 || undefined} style={{ "--record-sheet-ratio": sheetRatio } as CSSProperties} data-mobile-mosaic={mobileSpans ? true : undefined} data-artwork-pair={slug === "mulholland-dr" ? "" : undefined}>
      {[...rows].sort(([a], [b]) => a - b).map(([row, indices]) => <div className={s.brandRow} key={row} style={items[indices[0]].rowWidth ? { maxWidth: recordPreview ? undefined : items[indices[0]].rowWidth, marginInline: "auto", width: "100%" } : undefined}>
        {indices.map(i => {
          const item = items[i];
          const ratio = mediaAspectRatio(item);
          const fraction = ratio / indices.reduce((total, index) => total + mediaAspectRatio(items[index]), 0);
          const maxWidth = items[indices[0]].rowWidth ?? 1252;
          const span = mobileSpans?.[i];
          const mobileSize = span && span < 24 ? `${Math.ceil(100 * span / 24)}vw` : "calc(100vw - 40px)";
          const sizes = `(max-width: 600px) ${mobileSize}, (max-width: 1392px) ${90 * fraction}vw, ${maxWidth * fraction}px`;
          return <div key={item.key} className={s.brandTile} data-artwork-index={i} style={{ "--artwork-ratio": ratio, "--mobile-artwork-padding": `${100 / ratio}%`, "--mobile-artwork-span": span, flex: `${ratio} 1 0` } as CSSProperties}>
          <MediaPlaceholder label={item.label} language={language} className={s.brandArtwork} mediaId={item.mediaId} sizes={sizes} original={recordPreview && (slug === "vnt-agencia" || slug === "mulholland-dr")} />
          </div>;
        })}
      </div>)}
    </div>
  </>;
}

function BrandMosaic({ project, language, recordPreview }: { project: BrandingProject; language: Language; recordPreview?: boolean }) {
  return <section className={s.displaySection} aria-label={language === "es" ? "Mosaico de identidad" : "Brand mosaic"} data-display="branding">
    <ArtworkRows language={language} slug={project.slug} recordPreview={recordPreview} items={project.media.gallery.map((item, i) => ({ ...item, key: item.src, mediaId: `gallery-${i}`, label: project.translations[language].galleryAlts?.[i] ?? `${project.client} ${i + 1}` }))} />
  </section>;
}

function BrandDisplay({ entry, language, recordPreview }: { entry: ProjectEntry; language: Language; recordPreview?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const es = language === "es";
  const labels = es ? ["Logotipo", "Isotipo", "Sistema gráfico", "Aplicación principal", "Papelería", "Empaque / objeto", "Manual de identidad"] : ["Logotype", "Brand mark", "Graphic system", "Main application", "Stationery", "Packaging / object", "Brand guidelines"];
  const move = (by: number) => viewport.current?.scrollBy({ left: by * viewport.current.clientWidth * .75, behavior: reduce ? "auto" : "smooth" });
  if (entry.project?.category === "branding" && entry.project.presentation === "mosaic") return <BrandMosaic project={entry.project} language={language} recordPreview={recordPreview} />;
  return <section className={s.displaySection} aria-label={es ? "Mosaico de identidad" : "Brand mosaic"} data-display="branding">
    <div className={s.mosaicViewport} ref={viewport} tabIndex={0} role="region" aria-label={es ? "Aplicaciones de la identidad" : "Brand applications"}><div className={s.brandMosaic}>{labels.map((label, i) => <MediaPlaceholder key={label} label={label} className={i === 0 || i === 3 ? s.mosaicTall : s.mosaicTile} mediaId={`gallery-${i}`} language={language} />)}</div></div>
    <Controls spread onMove={move} previous={es ? "Aplicaciones anteriores" : "Previous applications"} next={es ? "Aplicaciones siguientes" : "Next applications"} />
    <div className={s.brandFoundation}><div><h3>{es ? "Sistema visual" : "Visual system"}</h3><p>{es ? "Espacio para explicar la idea, las decisiones de identidad y cómo se aplican." : "Space to explain the idea, identity decisions, and their applications."}</p></div><MediaPlaceholder label={es ? "Paleta / tipografía / recursos" : "Palette / typography / assets"} language={language} /></div>
  </section>;
}

function UxDisplay({ entry, language }: { entry: ProjectEntry; language: Language }) {
  const [screen, setScreen] = useState(0);
  const es = language === "es";
  const screens = entry.project?.translations[language].screens;
  const uxMedia = entry.project?.category === "ux-ui" ? entry.project.media : null;
  const total = Math.max(screens?.length || 0, uxMedia?.screens?.length || 0) || 4;
  const name = screens?.[screen]?.title ?? `${es ? "Pantalla" : "Screen"} ${screen + 1}`;
  const move = (by: number) => setScreen(value => (value + by + total) % total);
  const mobile = entryPresentation(entry) === "mobile";
  return <section className={`${s.displaySection} ${s.uxDisplay}`} aria-label={es ? "Pantallas del proyecto" : "Project screens"} data-display="ux">
    <div className={s.wireframeRow}>{[1, 2, 3].map(i => <MediaPlaceholder label={`${es ? "recorte" : "detail"} ${i}`} language={language} mediaId={`wireframe-${i - 1}`} key={i} />)}</div>
    <div className={s.displayHeading}><h2>{es ? "Pantallas" : "Screens"}</h2></div>
    {mobile ? <PhoneGallery labels={Array.from({ length: total }, (_, i) => `${es ? "Móvil" : "Mobile"} / ${screens?.[i]?.title ?? `${es ? "Pantalla" : "Screen"} ${i + 1}`}`)} language={language} ux mediaPrefix="mobile" /> : <div>
      <div className={s.devicePair}><div className={s.computer}><div className={s.desktopDevice}><div className={s.browserChrome}><i /><i /><i /><span>{entry.project?.client ?? (es ? "Nombre del producto" : "Product name")}</span></div><MediaPlaceholder label={`${es ? "Escritorio" : "Desktop"} / ${name}`} className={s.desktopScreen} language={language} mediaId={`desktop-${screen}`} /></div><div className={s.computerStand} /></div><PhoneFrame label={`${es ? "Móvil" : "Mobile"} / ${name}`} language={language} ux mediaId={`mobile-${screen}`} /></div>
      <Controls spread onMove={move} previous={es ? "Pantalla anterior" : "Previous screen"} next={es ? "Pantalla siguiente" : "Next screen"} />
      <span className={s.srOnly} aria-live="polite">{name}, {screen + 1} / {total}</span>
    </div>}
  </section>;
}

function GraphicDisplay({ entry, language, recordPreview }: { entry: ProjectEntry; language: Language; recordPreview?: boolean }) {
  const es = language === "es";
  const system = entryPresentation(entry) === "system";
  const piece = entry.project?.translations[language].pieces?.[0];
  const label = piece?.title ?? (es ? "PIEZA" : "PIECE");
  const project = entry.project?.category === "graphic-systems" ? entry.project : null;
  if (project && project.media.pieces.every(item => item.src && item.width && item.height)) return <section className={`${s.displaySection} ${s.graphicCollection}`} aria-label={es ? "Piezas del proyecto" : "Project artwork"} data-display="graphic">
    <ArtworkRows language={language} slug={project.slug} recordPreview={recordPreview} items={project.media.pieces.map((item, i) => ({ ...item, key: item.id, mediaId: `piece-${i}`, label: project.translations[language].pieces?.[i]?.title ?? `${project.client} ${i + 1}` }))} />
  </section>;
  return <section className={`${s.displaySection} ${s.graphicDisplay}`} aria-label={system ? (es ? "Sistema gráfico" : "Graphic system") : (es ? "Pieza gráfica" : "Graphic piece")} data-display="graphic">
    <div className={s.displayHeading}><h2>{system ? (es ? "Sistema Gráfico" : "Graphic System") : (es ? "Pieza" : "Piece")}</h2></div>
    <div className={s.graphicViewer}><div className={s.graphicCaption}><span>{entry.project?.client ?? (es ? "Nombre del proyecto" : "Project name")}</span><span>{piece?.meta ?? (es ? "Formato por definir" : "Format to define")}</span></div>
      {system ? <div className={s.graphicSystem}><MediaPlaceholder label={label} language={language} className={s.systemTall} mediaId="piece-0" /><div className={s.systemMiddle}><MediaPlaceholder label={label} language={language} mediaId="piece-1" /><MediaPlaceholder label={label} language={language} mediaId="piece-2" /></div><div className={s.systemRight}>{[1, 2, 3].map(i => <MediaPlaceholder key={i} label={label} language={language} mediaId={`piece-${i + 2}`} />)}</div></div> : <div className={s.posterStage}><MediaPlaceholder label={label} language={language} className={s.poster} mediaId="piece-0" /></div>}
    </div>
    <div className={s.editorialPair}><MediaPlaceholder label={es ? "detalle" : "detail"} language={language} /><MediaPlaceholder label={es ? "Detalle / materialidad" : "Detail / material"} language={language} /></div>
  </section>;
}

export function ProjectPresentation({ entry, language, recordPreview = false }: { entry: ProjectEntry; language: Language; recordPreview?: boolean }) {
  const es = language === "es";
  const copy = entry.project?.translations[language];
  const details = copy?.details ?? [];
  const credits = useScrollReveal<HTMLDListElement>("", 90);
  const summary = useScrollReveal<HTMLDivElement>(s.projectSummary, 115);
  const packaging = entry.project?.category === "branding" && entry.project.presentation === "packaging" ? entry.project : null;
  const suppliedUx = entry.project?.category === "ux-ui" && Boolean(entry.project.media.gallery?.length);
  const suppliedWeb = entry.project?.category === "ux-ui" && Boolean(entry.project.media.webPreview);
  const suppliedGraphic = entry.project?.category === "graphic-systems" && entry.project.media.pieces.every(item => item.src && item.width && item.height);
  const compact = entry.category === "social-media" || entryPresentation(entry) === "mosaic" || Boolean(packaging) || suppliedGraphic || suppliedUx || suppliedWeb;
  const intro = <header className={s.projectIntro} data-record-details={recordPreview ? "" : undefined}><div className={s.projectDetails}>
      {!recordPreview && <h1><RevealText block><FittedText>{entryTitle(entry, language)}</FittedText></RevealText></h1>}
      {details.length > 0 && <dl {...credits}>{details.map(detail => <div key={detail.label}><dt>{detail.label}</dt><dd>{(() => {
        const items = /^(rol|role|entregables|deliverables)$/i.test(detail.label)
          ? detail.value.split(/\s*·\s*/).map(item => item.trim()).filter(Boolean)
            .map(item => item.replace(/\p{L}/u, first => first.toLocaleUpperCase(language)))
          : [];
        return items.length > 1
          ? <ul className={s.creditList} role="list">{items.map((item, i) => <li key={`${i}:${item}`}>{item}</li>)}</ul>
          : items[0] ?? detail.value;
      })()}</dd></div>)}</dl>}
    </div><div {...summary}><p>{copy?.summary ?? (es ? "Espacio para presentar el proyecto, su contexto y el objetivo del trabajo." : "Space to introduce the project, its context, and its objective.")}</p></div></header>;
  const artwork = <>
    {packaging && <PackagingPresentation language={language} />}
    {entry.category === "social-media" && <SocialDisplay entry={entry} language={language} />}
    {entry.category === "branding" && !packaging && <BrandDisplay entry={entry} language={language} recordPreview={recordPreview} />}
    {entry.category === "ux-ui" && (entry.project?.category === "ux-ui" && suppliedUx ? <UxCaseStudy project={entry.project} language={language} recordPreview={recordPreview} /> : entry.project?.category === "ux-ui" && suppliedWeb ? <WebCasePreview project={entry.project} language={language} allowLive={!recordPreview || entry.project.slug === "vnt-web"} /> : <UxDisplay entry={entry} language={language} />)}
    {entry.category === "graphic-systems" && <GraphicDisplay entry={entry} language={language} recordPreview={recordPreview} />}
    {!compact && !recordPreview && <section className={s.process}><h2>{es ? "Detrás del proyecto" : "Behind the project"}</h2><div>{(es ? ["Punto de partida", "Decisiones de diseño", "Resultado"] : ["Starting point", "Design decisions", "Outcome"]).map(title => <div key={title}><h3>{title}</h3><p>{es ? "Texto del caso por completar." : "Case text to complete."}</p></div>)}</div></section>}
  </>;
  return <ProjectMediaGallery items={projectMedia(entry, language)} language={language}><article className={s.presentation} data-record-preview={recordPreview ? "" : undefined} data-project-slug={recordPreview ? entry.project?.slug : undefined} data-project-category={entry.category} data-presentation={entryPresentation(entry)}>
    {!recordPreview && <p className={s.discipline}>{disciplineNames[entry.category][language]}{entry.project ? ` / ${projectPeriod(entry.project)}` : ""}</p>}
    {!recordPreview && intro}
    <ScrollReveal className={s.projectWorks} delay={recordPreview ? 55 : 120} variant="media">
      {recordPreview ? <div data-record-artwork className={s.recordArtwork}>{artwork}</div> : artwork}
    </ScrollReveal>
    {recordPreview && <div className={s.recordDetails}>{intro}</div>}
  </article></ProjectMediaGallery>;
}
