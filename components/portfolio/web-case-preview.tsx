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
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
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
  const [device, setDevice] = useState<Device>("mobile");
  const [showContact, setShowContact] = useState(false);
  const preview = project.media.webPreview;
  const siteUrl = project.externalUrl;
  if (!preview || !siteUrl) return null;

  const es = language === "es";
  // The client sites are authorized to embed only on the canonical portfolio origin.
  const contact = preview.sections.find(section => section.path === preview.contactPath);
  const previewingContact = showContact && Boolean(contact);
  const showLive = allowLive && authorizedOrigin && !contact;
  const desktopSection = previewingContact && contact ? contact : preview.sections[0];
  const mobileSection = previewingContact && contact ? contact
    : preview.sections.find(section => section.path === preview.mobilePath) ?? desktopSection;
  // VNT starts its embedded walkthrough at the localized homepage.
  const vntSite = project.slug === "vnt-web";
  const localizedHome = es ? "/es" : "/en";
  const desktopUrl = new URL(vntSite ? localizedHome : desktopSection.path, siteUrl).href;
  const mobileUrl = new URL(vntSite ? localizedHome : mobileSection.path, siteUrl).href;
  const desktopLabel = es ? "Escritorio" : "Desktop";
  const mobileLabel = es ? "Móvil" : "Mobile";
  const desktopTitle = [project.client, desktopSection.label[language], desktopLabel].join(" / ");
  const mobileTitle = [project.client, mobileSection.label[language], mobileLabel].join(" / ");

  return <section className={s.story} aria-label={es ? "Recorrido del sitio" : "Website walkthrough"} data-display="web-case">
    <header className={s.heading}>
      <h2>{previewingContact ? (es ? "Contacto" : "Contact") : showLive ? (es ? "Recorré la web" : "Explore the website") : (es ? "Vistas del sitio" : "Website views")}</h2>
      <a className={s.external} href={previewingContact ? desktopUrl : siteUrl} target="_blank" rel="noopener noreferrer">
        {previewingContact ? (es ? "Abrir contacto real" : "Open live contact") : (es ? "Abrir sitio real" : "Open live website")} <span aria-hidden="true">↗</span>
      </a>
    </header>
    {contact ? <div className={s.previewControls}>
      <button type="button" aria-pressed={previewingContact} onClick={() => setShowContact(!previewingContact)}>
        {previewingContact ? (es ? "Volver al sitio" : "Back to website") : (es ? "Ver contacto" : "View contact")}
      </button>
      {previewingContact ? <p>{es ? "Vista de solo lectura. Para enviar una consulta, abrí el sitio real." : "Read-only preview. Open the live site to send an inquiry."}</p> : null}
    </div> : null}
    {isMobile && <div className={s.controls} role="group" aria-label={es ? "Dispositivo" : "Device"}>
      <button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}>{mobileLabel}</button>
      <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>{desktopLabel}</button>
    </div>}
    <div className={s.devices} data-device-pair={!isMobile}>
      {(!isMobile || device === "desktop") && <figure className={s.computer}>
        <figcaption>{desktopLabel}</figcaption>
        <div className={s.monitor}>
          <div className={s.monitorBar} aria-hidden="true"><i /><i /><i /><span>{project.media.appDomain}</span></div>
          <div className={s.monitorScreen}>
            {showLive
              ? <LiveViewport url={desktopUrl} mobile={false} title={desktopTitle} />
              : <CaptureViewport key={desktopSection.path} shot={desktopSection.desktop} caption={desktopTitle} />}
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
              ? <LiveViewport url={mobileUrl} mobile title={mobileTitle} />
              : <CaptureViewport key={mobileSection.path} shot={mobileSection.mobile} caption={mobileTitle} />}
          </div>
        </div>
      </figure>}
    </div>
  </section>;
}
