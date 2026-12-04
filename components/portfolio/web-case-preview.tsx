"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Language, UxUiProject, WebPreviewSection } from "@/lib/projects/types";
import s from "./web-case-preview.module.css";

const portfolioOrigin = "https://valmagraphic.com";
const mobileQuery = "(max-width: 600px)";
type Device = "desktop" | "mobile";

function subscribeToViewport(onChange: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getMobileViewport() {
  return window.matchMedia(mobileQuery).matches;
}

function subscribeToOrigin() {
  return () => {};
}

function getAuthorizedOrigin() {
  return window.location.origin === portfolioOrigin;
}

function serverSnapshot() {
  return false;
}

function LiveViewport({ url, mobile, title, allowForms }: { url: string; mobile: boolean; title: string; allowForms?: true }) {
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
      sandbox={`allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox${allowForms ? " allow-forms" : ""}`}
      referrerPolicy="no-referrer" />
  </div>;
}

function CaptureViewport({ shot, caption }: { shot: WebPreviewSection[Device]; caption: string }) {
  return <div className={s.scroll} tabIndex={0} role="region" aria-label={caption}>
    <Image src={shot.src} alt={caption} width={shot.width} height={shot.height}
      className={s.page} loading="lazy" unoptimized />
  </div>;
}

export function WebCasePreview({ project, language, allowLive }: {
  project: UxUiProject;
  language: Language;
  allowLive: boolean;
}) {
  const isMobile = useSyncExternalStore(subscribeToViewport, getMobileViewport, serverSnapshot);
  const authorizedOrigin = useSyncExternalStore(subscribeToOrigin, getAuthorizedOrigin, serverSnapshot);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [device, setDevice] = useState<Device>("mobile");
  const [live, setLive] = useState(false);
  const preview = project.media.webPreview;
  const siteUrl = project.externalUrl;
  if (!preview || !siteUrl) return null;

  const es = language === "es";
  const canGoLive = allowLive && authorizedOrigin;
  const showLive = canGoLive && live;
  const section = preview.sections[sectionIndex];
  const sectionName = section.label[language];
  const sectionUrl = new URL(section.path, siteUrl).href;
  const desktopLabel = es ? "Escritorio" : "Desktop";
  const mobileLabel = es ? "Móvil" : "Mobile";
  const desktopTitle = [project.client, sectionName, desktopLabel].join(" / ");
  const mobileTitle = [project.client, sectionName, mobileLabel].join(" / ");

  return <section className={s.story} aria-label={es ? "Recorrido del sitio" : "Website walkthrough"} data-display="web-case">
    <header className={s.heading}>
      <div><h2>{es ? "Recorré la web" : "Explore the website"}</h2>
        <p>{showLive ? (es ? "Sitio en vivo" : "Live website") : (es ? "Capturas de diseño" : "Design screenshots")}</p></div>
      <div className={s.actions}>
        {canGoLive && <button className={s.primary} type="button" onClick={() => setLive(value => !value)}>
          {showLive ? (es ? "Ver capturas" : "View screenshots") : (es ? "Probar sitio en vivo" : "Try live website")}
        </button>}
        <a className={canGoLive ? s.secondary : s.primary} href={sectionUrl} target="_blank" rel="noreferrer">
          {es ? "Abrir sitio real" : "Open live website"} ↗
        </a>
        {preview.extraLink && preview.extraLink.path !== section.path && <a className={s.secondary}
          href={new URL(preview.extraLink.path, siteUrl).href} target="_blank" rel="noreferrer">
          {preview.extraLink.label[language]} ↗
        </a>}
      </div>
    </header>
    {(preview.sections.length > 1 || isMobile) && <div className={s.selectors}>
      {preview.sections.length > 1 && <nav className={s.controls} aria-label={es ? "Secciones del recorrido" : "Walkthrough sections"}>
        {preview.sections.map((item, index) => <button type="button" key={item.path}
          aria-pressed={index === sectionIndex} onClick={() => setSectionIndex(index)}>{item.label[language]}</button>)}
      </nav>}
      {isMobile && <div className={s.controls} role="group" aria-label={es ? "Dispositivo" : "Device"}>
        <button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}>{mobileLabel}</button>
        <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>{desktopLabel}</button>
      </div>}
    </div>}
    <div className={s.devices} data-device-pair={!isMobile}>
      {(!isMobile || device === "desktop") && <figure className={s.computer}>
        <figcaption>{desktopLabel}</figcaption>
        <div className={s.monitor}>
          <div className={s.monitorBar} aria-hidden="true"><i /><i /><i /><span>{project.media.appDomain}</span></div>
          <div className={s.monitorScreen}>
            {showLive
              ? <LiveViewport key={sectionUrl} url={sectionUrl} mobile={false} title={desktopTitle} allowForms={preview.allowForms} />
              : <CaptureViewport key={section.desktop.src} shot={section.desktop} caption={desktopTitle} />}
          </div>
        </div>
        <div className={s.stand} aria-hidden="true" />
      </figure>}
      {(!isMobile || device === "mobile") && <figure className={s.phone}>
        <figcaption>{mobileLabel}</figcaption>
        <div className={s.handset}>
          <span className={s.camera} aria-hidden="true" />
          <div className={s.phoneScreen}>
            {showLive
              ? <LiveViewport key={sectionUrl} url={sectionUrl} mobile title={mobileTitle} allowForms={preview.allowForms} />
              : <CaptureViewport key={section.mobile.src} shot={section.mobile} caption={mobileTitle} />}
          </div>
        </div>
      </figure>}
    </div>
  </section>;
}
