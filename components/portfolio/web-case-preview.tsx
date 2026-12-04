"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Language, UxUiProject } from "@/lib/projects/types";
import s from "./web-case-preview.module.css";

const liveSites = {
  argenpel: "https://argen-pel.com.ar/",
  "mat-pilates": "https://matpilatescn.com/",
  "el-faraon-web": "https://elfaraoncatering.com.ar/",
} as const;

type Shot = readonly [file: string, width: number, height: number];
type Demo = { es: string; en: string; desktop: Shot; mobile: Shot; mobileLabel?: Record<Language, string> };

const demos: Record<"argenpel" | "el-faraon-web", Demo[]> = {
  argenpel: [
    { es: "Inicio", en: "Homepage", desktop: ["home", 1440, 2051], mobile: ["home-mobile", 375, 2400] },
    { es: "Productos", en: "Products", desktop: ["products", 1440, 1874], mobile: ["products-mobile", 375, 1731] },
    { es: "Contacto", en: "Contact", desktop: ["contact-desktop", 1440, 1998], mobile: ["contact", 375, 1761] },
  ],
  "el-faraon-web": [
    { es: "Landing", en: "Landing page", desktop: ["home", 1440, 2521], mobile: ["menu-corpo", 375, 6983], mobileLabel: { es: "Menú corporativo", en: "Corporate menu" } },
  ],
};

function LiveViewport({ url, mobile, title }: { url: string; mobile: boolean; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  // Virtual viewports keep desktop and mobile breakpoints independent of their visual size.
  const width = mobile ? 390 : 1440;
  const height = mobile ? 844 : 900;
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);
  return <div className={s.viewport} ref={host}>
    <iframe title={title} src={url} className={s.frame}
      style={{ width, height, transform: `scale(${scale})`, visibility: scale > 0 ? "visible" : "hidden" }}
      sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" />
  </div>;
}

function DemoViewport({ slug, shot, caption }: { slug: string; shot: Shot; caption: string }) {
  const [file, width, height] = shot;
  return <div key={file} className={s.scroll} tabIndex={0} aria-label={caption}>
    <Image src={`/projects/${slug}/tour-${file}.webp`} alt={caption}
      width={width} height={height} className={s.page} unoptimized />
  </div>;
}

export function WebCasePreview({ project, language }: { project: UxUiProject; language: Language }) {
  const es = language === "es";
  const slug = project.slug as keyof typeof liveSites;
  const url = liveSites[slug] ?? project.externalUrl;
  const demo = slug === "argenpel" || slug === "el-faraon-web" ? demos[slug] : undefined;
  const live = slug === "mat-pilates";
  const [view, setView] = useState(0);
  const pane = demo?.[view] ?? demo?.[0];
  const desktopLabel = es ? "Escritorio" : "Desktop";
  const mobileLabel = pane?.mobileLabel?.[language] ?? (es ? "Móvil" : "Mobile");
  const desktopTitle = `${project.client} / ${pane?.[language] ?? ""} / ${desktopLabel}`;
  const mobileTitle = `${project.client} / ${pane?.mobileLabel?.[language] ?? [pane?.[language], mobileLabel].filter(Boolean).join(" / ")}`;
  return <section className={s.story} aria-label={es ? "Recorrido del sitio" : "Website walkthrough"} data-display="web-case">
    <header className={s.heading}>
      <div><h2>{es ? "Recorré la web" : "Explore the website"}</h2>
        <p>{live ? (es ? "Sitio real en escritorio y móvil." : "Live site on desktop and mobile.")
          : (es ? "Recorrido de diseño en escritorio y móvil." : "Design walkthrough on desktop and mobile.")}</p></div>
      {url && <div className={s.actions}>
        <a className={s.primary} href={url} target="_blank" rel="noreferrer">{es ? "Ir al sitio web" : "Visit the website"} ↗</a>
        {slug === "el-faraon-web" && <a className={s.secondary} href="https://elfaraoncatering.com.ar/menu/corpo/" target="_blank" rel="noreferrer">{es ? "Ver menú" : "View menu"} ↗</a>}
      </div>}
    </header>
    {demo && demo.length > 1 && <nav className={s.controls} aria-label={es ? "Secciones del recorrido" : "Walkthrough sections"}>
      {demo.map((button, i) => <button type="button" key={button.es} aria-pressed={i === view} onClick={() => setView(i)}>{button[language]}</button>)}
    </nav>}
    {(pane || live && url) && <div className={s.devices} data-device-pair="true">
      <figure className={s.computer}>
        <figcaption>{desktopLabel}</figcaption>
        <div className={s.monitor}>
          <div className={s.monitorBar} aria-hidden="true"><i /><i /><i /><span>{project.media.appDomain}</span></div>
          <div className={s.monitorScreen}>
            {live && url ? <LiveViewport url={url} mobile={false} title={desktopTitle} /> : pane && <DemoViewport slug={slug} shot={pane.desktop} caption={desktopTitle} />}
          </div>
        </div>
        <div className={s.stand} aria-hidden="true" />
      </figure>
      <figure className={s.phone}>
        <figcaption>{mobileLabel}</figcaption>
        <div className={s.handset}>
          <span className={s.camera} aria-hidden="true" />
          <div className={s.phoneScreen}>
            {live && url ? <LiveViewport url={url} mobile title={mobileTitle} /> : pane && <DemoViewport slug={slug} shot={pane.mobile} caption={mobileTitle} />}
          </div>
        </div>
      </figure>
    </div>}
  </section>;
}
