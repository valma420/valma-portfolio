"use client";

import { DiagonalArrow } from "./diagonal-arrow";
import Image, { type ImageProps } from "next/image";
import { createContext, useContext, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { gallerySlides, mediaAspectRatio, type GallerySlide, type ProjectMediaItem } from "@/lib/projects/media";
import type { Language } from "@/lib/projects/types";
import s from "./project-media.module.css";

const GalleryContext = createContext<{ items: ProjectMediaItem[]; open: (id: string) => void; language: Language; isOpen: boolean } | null>(null);

export function useProjectMedia(id?: string) {
  return useContext(GalleryContext)?.items.find(item => item.id === id);
}

export function useProjectGalleryOpen() {
  return useContext(GalleryContext)?.isOpen ?? false;
}

export function CroppableImage({ alt, crop, fit = "contain", ...props }: Omit<ImageProps, "fill" | "width" | "height" | "style"> & Pick<ProjectMediaItem, "crop" | "fit">) {
  if (!crop) return <Image {...props} alt={alt} fill style={{ objectFit: fit }} />;
  const { left, top, right, bottom } = crop;
  const visibleWidth = 1 - left - right;
  const visibleHeight = 1 - top - bottom;
  return <span style={{ position: "absolute", width: `${100 / visibleWidth}%`, height: `${100 / visibleHeight}%`, left: `${-left * 100 / visibleWidth}%`, top: `${-top * 100 / visibleHeight}%` }}>
    <Image {...props} alt={alt} fill style={{ objectFit: "fill" }} />
  </span>;
}

export function ProjectMedia({ item, className = "", tabIndex, onAspectRatio, inlinePlayback = false, original = false, sizes = "(max-width: 600px) 100vw, 800px" }: { item: ProjectMediaItem; className?: string; tabIndex?: number; onAspectRatio?: (ratio: number) => void; inlinePlayback?: boolean; original?: boolean; sizes?: string }) {
  const gallery = useContext(GalleryContext);
  const es = gallery?.language === "es";
  if (item.video && inlinePlayback) return <div className={`${s.thumbnail} ${s.inlineVideo} ${className}`}>
    <video key={item.src} src={item.src} poster={item.poster} controls playsInline preload="metadata" aria-label={item.alt} onLoadedMetadata={event => { const video = event.currentTarget; if (video.videoWidth && video.videoHeight) onAspectRatio?.(video.videoWidth / video.videoHeight); }} />
    <button type="button" className={s.videoExpand} onClick={() => gallery?.open(item.id)} aria-label={`${es ? "Ampliar" : "Enlarge"}: ${item.alt}`}><DiagonalArrow size={15} /></button>
  </div>;
  return <button type="button" tabIndex={tabIndex} className={`${s.thumbnail} ${className}`} style={item.background ? { backgroundColor: item.background } : undefined} onClick={() => gallery?.open(item.id)} aria-label={`${es ? "Ampliar" : "Enlarge"}: ${item.alt}`}>
    {item.video && !item.poster ? <video src={item.src} preload="metadata" muted playsInline aria-label={item.alt} onLoadedMetadata={event => { const video = event.currentTarget; if (video.videoWidth && video.videoHeight) onAspectRatio?.(video.videoWidth / video.videoHeight); }} /> : <CroppableImage src={item.video ? item.poster! : item.src} alt={item.alt} sizes={sizes} quality={90} unoptimized={original || item.unoptimized} crop={item.crop} fit={item.fit} onLoad={event => { const image = event.currentTarget; if (image.naturalWidth && image.naturalHeight) onAspectRatio?.(image.naturalWidth / image.naturalHeight); }} />}
    <span className={s.expand} aria-hidden="true">{item.video ? (es ? "VER VIDEO" : "PLAY VIDEO") : (es ? "AMPLIAR" : "ENLARGE")}</span>
    {item.slides && <span className={s.carouselBadge}> {es ? "CARRUSEL" : "CAROUSEL"} · {item.slides.length}</span>}
  </button>;
}

export function ProjectMediaGallery({ items, language, children }: { items: ProjectMediaItem[]; language: Language; children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const slides = gallerySlides(items);
  const activeIndex = slides.findIndex(item => item.sourceId === activeId);
  function open(id: string) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveId(id);
  }
  return <GalleryContext.Provider value={{ items, language, open, isOpen: activeIndex >= 0 }}>
    {children}
    {activeIndex >= 0 && createPortal(<MediaViewer items={slides} initialIndex={activeIndex} language={language} returnFocus={opener} onClose={() => setActiveId(null)} />, document.body)}
  </GalleryContext.Provider>;
}

function MediaViewer({ items, initialIndex, language, returnFocus, onClose }: { items: GallerySlide[]; initialIndex: number; language: Language; returnFocus: RefObject<HTMLElement | null>; onClose: () => void }) {
  const [index, setIndex] = useState(initialIndex);
  const dialog = useRef<HTMLDialogElement>(null);
  const captionId = useId();
  const start = useRef<{ x: number; y: number } | null>(null);
  const es = language === "es";
  const item = items[index];
  const move = (by: number) => setIndex(value => (value + by + items.length) % items.length);

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = returnFocus.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element?.showModal();
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [returnFocus]);

  return <dialog ref={dialog} className={s.viewer} aria-label={es ? "Galería del proyecto en pantalla completa" : "Full-screen project gallery"} aria-describedby={captionId}
    onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        if (items.length > 1) move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
    <header className={s.toolbar}>
      <p aria-live="polite" aria-atomic="true">{item.slideCount > 1 ? <>
        <span className={s.plateCount}>{es ? `Placa ${item.slideIndex + 1} de ${item.slideCount}` : `Slide ${item.slideIndex + 1} of ${item.slideCount}`}</span>
        <span className={s.galleryCount}>{es ? `Pieza ${item.pieceIndex + 1} de ${item.pieceCount}` : `Item ${item.pieceIndex + 1} of ${item.pieceCount}`}</span>
      </> : `${item.pieceIndex + 1} / ${item.pieceCount}`}</p>
      <button autoFocus type="button" className={s.close} onClick={onClose} aria-label={es ? "Cerrar galería" : "Close gallery"}><span aria-hidden="true" /></button>
    </header>
    <div className={s.stage} onTouchStart={event => { const touch = event.changedTouches[0]; start.current = { x: touch.clientX, y: touch.clientY }; }} onTouchEnd={event => {
      const touch = event.changedTouches[0];
      if (start.current && !item.video && items.length > 1 && Math.abs(touch.clientX - start.current.x) > 50 && Math.abs(touch.clientY - start.current.y) < 60) move(touch.clientX < start.current.x ? 1 : -1);
      start.current = null;
    }}>
      {item.video ? <video key={item.src} src={item.src} poster={item.poster} controls playsInline autoPlay aria-label={item.alt} /> : item.crop || item.background ? <div className={s.croppedStage} style={{ "--crop-ratio": mediaAspectRatio(item), backgroundColor: item.background } as CSSProperties}><CroppableImage key={item.src} src={item.src} alt={item.alt} sizes="100vw" quality={90} unoptimized={item.unoptimized} priority draggable={false} crop={item.crop} fit={item.fit} /></div> : <Image key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" quality={90} unoptimized={item.unoptimized} priority draggable={false} />}
    </div>
    <footer className={s.navigation}>
      <button type="button" onClick={() => move(-1)} disabled={items.length < 2} aria-label={es ? "Imagen anterior" : "Previous image"}><span className={s.arrow} aria-hidden="true" /></button>
      <p id={captionId}>{item.alt}</p>
      <button type="button" onClick={() => move(1)} disabled={items.length < 2} aria-label={es ? "Imagen siguiente" : "Next image"}><span className={`${s.arrow} ${s.next}`} aria-hidden="true" /></button>
    </footer>
  </dialog>;
}
