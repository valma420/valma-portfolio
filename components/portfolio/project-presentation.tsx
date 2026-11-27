"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { disciplineNames, entryTitle, type ProjectEntry } from "@/lib/projects/catalogue";
import type { Language } from "@/lib/projects/types";
import s from "./project-pages.module.css";

export function MediaPlaceholder({ label, className = "", language = "es" }: { label: string; className?: string; language?: Language }) {
  return <div className={`${s.placeholder} ${className}`} data-placeholder="media"><span>{label}</span><small>{language === "es" ? "Imagen por sumar" : "Image to add"}</small><i aria-hidden="true" /></div>;
}

function Controls({ index, total, onMove, previous, next }: { index: number; total: number; onMove: (direction: number) => void; previous: string; next: string }) {
  return <div className={s.controls}><button type="button" onClick={() => onMove(-1)} aria-label={previous}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27 16H5m9-9-9 9 9 9" /></svg></button><span aria-live="polite">{index + 1} / {total}</span><button type="button" onClick={() => onMove(1)} aria-label={next}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 16h22m-9-9 9 9-9 9" /></svg></button></div>;
}

function SocialDisplay({ entry, language }: { entry: ProjectEntry; language: Language }) {
  const [story, setStory] = useState(0);
  const [paused, setPaused] = useState(false);
  const es = language === "es";
  const project = entry.project?.category === "social-media" ? entry.project : null;
  const count = project?.media.feed.length || 9;
  const stories = project?.media.stories.length || 4;
  const move = (by: number) => setStory(value => (value + by + stories) % stories);
  return <section className={s.displaySection} aria-label={es ? "Feed e historias" : "Feed and stories"} data-display="social">
    <div className={s.displayHeading}><h2>{es ? "Feed e historias" : "Feed and stories"}</h2><p>{es ? "Publicaciones / historias / contenido digital" : "Posts / stories / digital content"}</p></div>
    <div className={s.socialDisplay}>
      <div><div className={s.feedViewport} data-paused={paused} tabIndex={0} aria-label={es ? "Vista previa del feed" : "Feed preview"}>
        <div className={s.feedTrack}>{[0, 1].map(sequence => <div className={s.feedSequence} key={sequence} aria-hidden={sequence === 1}>{Array.from({ length: count }, (_, i) => <MediaPlaceholder label={`${es ? "Publicación" : "Post"} ${String(i + 1).padStart(2, "0")}`} className={s.feedPost} language={language} key={i} />)}</div>)}</div>
      </div><button type="button" className={s.textButton} onClick={() => setPaused(value => !value)}>{paused ? (es ? "Reanudar feed" : "Resume feed") : (es ? "Pausar feed" : "Pause feed")}</button></div>
      <div className={s.storyColumn}><div className={s.storyPhone}><div className={s.phoneNotch} /><div className={s.storyBars}>{Array.from({ length: stories }, (_, i) => <span key={i} data-active={i === story} />)}</div><MediaPlaceholder label={`${es ? "Historia" : "Story"} ${story + 1}`} className={s.storyMedia} language={language} /></div><Controls index={story} total={stories} onMove={move} previous={es ? "Historia anterior" : "Previous story"} next={es ? "Historia siguiente" : "Next story"} /></div>
    </div>
  </section>;
}

function BrandDisplay({ language }: { language: Language }) {
  const viewport = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const es = language === "es";
  const labels = es ? ["Logotipo", "Isotipo", "Sistema gráfico", "Aplicación principal", "Papelería", "Packaging / objeto", "Manual de identidad"] : ["Logotype", "Brand mark", "Graphic system", "Main application", "Stationery", "Packaging / object", "Brand guidelines"];
  const move = (by: number) => viewport.current?.scrollBy({ left: by * viewport.current.clientWidth * .75, behavior: reduce ? "auto" : "smooth" });
  return <section className={s.displaySection} aria-label={es ? "Mosaico de identidad" : "Brand mosaic"} data-display="branding">
    <div className={s.displayHeading}><h2>{es ? "La identidad en uso" : "The identity in use"}</h2><div className={s.mosaicButtons}><button type="button" onClick={() => move(-1)} aria-label={es ? "Aplicaciones anteriores" : "Previous applications"}>←</button><button type="button" onClick={() => move(1)} aria-label={es ? "Aplicaciones siguientes" : "Next applications"}>→</button></div></div>
    <div className={s.mosaicViewport} ref={viewport} tabIndex={0} role="region" aria-label={es ? "Aplicaciones de la identidad" : "Brand applications"}><div className={s.brandMosaic}>{labels.map((label, i) => <MediaPlaceholder key={label} label={label} className={i === 0 || i === 3 ? s.mosaicTall : s.mosaicTile} language={language} />)}</div></div>
    <div className={s.brandFoundation}><div><h3>{es ? "Sistema visual" : "Visual system"}</h3><p>{es ? "Espacio para explicar la idea, las decisiones de identidad y cómo se aplican." : "Space to explain the idea, identity decisions, and their applications."}</p></div><MediaPlaceholder label={es ? "Paleta / tipografía / recursos" : "Palette / typography / assets"} language={language} /></div>
  </section>;
}

function UxDisplay({ entry, language }: { entry: ProjectEntry; language: Language }) {
  const [screen, setScreen] = useState(0);
  const es = language === "es";
  const screens = entry.project?.translations[language].screens;
  const total = screens?.length || 4;
  const name = screens?.[screen]?.title ?? `${es ? "Pantalla" : "Screen"} ${screen + 1}`;
  const move = (by: number) => setScreen(value => (value + by + total) % total);
  return <section className={s.displaySection} aria-label={es ? "Prototipo responsive" : "Responsive prototype"} data-display="ux">
    <div className={s.displayHeading}><h2>{es ? "Una experiencia, dos pantallas" : "One experience, two screens"}</h2><p>{es ? "Las dos vistas recorren el mismo flujo" : "Both views follow the same flow"}</p></div>
    <div className={s.devicePair}><div className={s.computer}><div className={s.desktopDevice}><div className={s.browserChrome}><i /><i /><i /><span>{entry.project?.client ?? (es ? "Nombre del producto" : "Product name")}</span></div><MediaPlaceholder label={`Desktop / ${name}`} className={s.desktopScreen} language={language} /></div><div className={s.computerStand} /></div><div className={s.uxPhone}><div className={s.phoneNotch} /><MediaPlaceholder label={`Mobile / ${name}`} language={language} /></div></div>
    <Controls index={screen} total={total} onMove={move} previous={es ? "Pantalla anterior" : "Previous screen"} next={es ? "Pantalla siguiente" : "Next screen"} />
    <div className={s.screenDescription} aria-live="polite"><span>{es ? "Recorrido" : "Flow"} / {screen + 1}</span><h3>{name}</h3><p>{screens?.[screen]?.copy ?? (es ? "Descripción de esta parte del recorrido por completar." : "Description of this part of the flow to complete.")}</p></div>
    <div className={s.wireframeRow}>{[1, 2, 3].map(i => <MediaPlaceholder label={`Wireframe ${i}`} language={language} key={i} />)}</div>
  </section>;
}

function GraphicDisplay({ entry, language }: { entry: ProjectEntry; language: Language }) {
  const [piece, setPiece] = useState(0);
  const es = language === "es";
  const pieces = entry.project?.translations[language].pieces;
  const total = pieces?.length || 3;
  const label = pieces?.[piece]?.title ?? `${es ? "Pieza gráfica" : "Graphic piece"} ${piece + 1}`;
  const move = (by: number) => setPiece(value => (value + by + total) % total);
  return <section className={s.displaySection} aria-label={es ? "Visor de piezas gráficas" : "Graphic piece viewer"} data-display="graphic">
    <div className={s.displayHeading}><h2>{es ? "Pieza por pieza" : "Piece by piece"}</h2><p>{es ? "Afiches / editorial / sistema visual" : "Posters / editorial / visual system"}</p></div>
    <div className={s.graphicViewer}><div className={s.graphicCaption} aria-live="polite"><span>{label}</span><span>{pieces?.[piece]?.meta ?? (es ? "Formato por definir" : "Format to define")}</span></div><div className={s.posterStage}><MediaPlaceholder label={label} language={language} className={s.poster} /></div><Controls index={piece} total={total} onMove={move} previous={es ? "Pieza anterior" : "Previous piece"} next={es ? "Pieza siguiente" : "Next piece"} /></div>
    <div className={s.pieceThumbs}>{Array.from({ length: total }, (_, i) => <button type="button" key={i} onClick={() => setPiece(i)} aria-label={`${es ? "Ver pieza" : "View piece"} ${i + 1}`} aria-pressed={piece === i}><span>{String(i + 1).padStart(2, "0")}</span></button>)}</div>
    <div className={s.editorialPair}><MediaPlaceholder label={es ? "Despliegue / doble página" : "Spread / double page"} language={language} /><MediaPlaceholder label={es ? "Detalle / materialidad" : "Detail / material"} language={language} /></div>
  </section>;
}

export function ProjectPresentation({ entry, language, overlay = false }: { entry: ProjectEntry; language: Language; overlay?: boolean }) {
  const es = language === "es";
  const copy = entry.project?.translations[language];
  const name = entryTitle(entry, language);
  return <article className={`${s.presentation} ${overlay ? s.overlayPresentation : ""}`} data-project-category={entry.category}>
    <header className={s.projectIntro}><div><p className={s.discipline}>{disciplineNames[entry.category][language]}{entry.project ? ` / ${entry.project.year}` : ""}</p>{!overlay && <h1>{name}</h1>}<p className={s.draftNotice}>{es ? "Maqueta / imágenes pendientes" : "Layout preview / images pending"}</p></div><div className={s.projectSummary}><p>{copy?.summary ?? (es ? "Espacio para presentar el proyecto, su contexto y el objetivo del trabajo." : "Space to introduce the project, its context, and its objective.")}</p><dl>{(copy?.details ?? [{ label: es ? "Cliente" : "Client", value: es ? "Por definir" : "To define" }, { label: es ? "Alcance" : "Scope", value: es ? "Por completar" : "To complete" }]).map(detail => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}</dl></div></header>
    {entry.category === "social-media" && <SocialDisplay entry={entry} language={language} />}
    {entry.category === "branding" && <BrandDisplay language={language} />}
    {entry.category === "ux-ui" && <UxDisplay entry={entry} language={language} />}
    {entry.category === "graphic-systems" && <GraphicDisplay entry={entry} language={language} />}
    <section className={s.process}><h2>{es ? "Detrás del proyecto" : "Behind the project"}</h2><div>{(es ? ["Punto de partida", "Decisiones de diseño", "Resultado"] : ["Starting point", "Design decisions", "Outcome"]).map(title => <div key={title}><h3>{title}</h3><p>{es ? "Texto del caso por completar." : "Case text to complete."}</p></div>)}</div></section>
  </article>;
}
