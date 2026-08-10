"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const categories = [
  { en: "Social Media", es: "Redes Sociales", href: "#social-media" },
  { en: "UX/UI", es: "UX/UI", href: "#ux-ui" },
  { en: "Branding", es: "Identidad", href: "#branding" },
  { en: "Graphic Systems", es: "Sistemas Gráficos", href: "#graphic-systems" },
];

const tools = [
  { name: "Adobe Illustrator", image: "/assets/illustrator.png" },
  { name: "Adobe Photoshop", image: "/assets/photoshop.png" },
  { name: "Adobe InDesign", image: "/assets/indesign.png" },
  { name: "Adobe After Effects", image: "/assets/after-effects.png" },
  { name: "Figma", image: "/assets/figma.png" },
  { name: "CapCut", image: "/assets/capcut.png" },
  { name: "Canva", image: "/assets/canva.png" },
];

const vicioFeed = Array.from({ length: 12 }, (_, index) => `/projects/vicio/feed-${String(index + 1).padStart(2, "0")}.jpg`);
const vicioStories = Array.from({ length: 4 }, (_, index) => `/projects/vicio/story-${String(index + 1).padStart(2, "0")}.jpg`);

const vntSlides = [
  { src: "/projects/vnt/brand-logo.webp", alt: "Logotipo de VNT Agencia", fit: "contain" },
  { src: "/projects/vnt/brand-symbol.webp", alt: "Símbolo de VNT Agencia", fit: "contain" },
  { src: "/projects/vnt/brand-pattern.webp", alt: "Patrón gráfico de VNT Agencia", fit: "cover" },
  { src: "/projects/vnt/mockup-sign.webp", alt: "Cartel exterior de VNT Agencia", fit: "cover" },
  { src: "/projects/vnt/mockup-stickers.webp", alt: "Stickers de VNT Agencia", fit: "cover" },
  { src: "/projects/vnt/mockup-card.webp", alt: "Tarjetas de VNT Agencia", fit: "cover" },
  { src: "/projects/vnt/mockup-tote.webp", alt: "Tote bag de VNT Agencia", fit: "cover" },
] as const;

type ActiveSection = "work" | "about" | "contact";
type Language = "en" | "es";
type RailItem = { title: string; titleEs?: string; category: string; categoryEs?: string; year: string; size: "narrow" | "medium" | "wide"; src?: string; artwork?: "wine" | "sky" | "cream" };

const LanguageContext = createContext<{ language: Language; toggleLanguage: () => void }>({ language: "en", toggleLanguage: () => undefined });
const useLanguage = () => useContext(LanguageContext);

function LanguageToggle({ hero = false }: { hero?: boolean }) {
  const { language, toggleLanguage } = useLanguage();
  const nextLanguage = language === "en" ? "es" : "en";

  return (
    <button className={`${styles.navLink} ${styles.languageToggle} ${hero ? styles.heroNavLink : ""}`} type="button" onClick={toggleLanguage} aria-label={language === "en" ? "Cambiar el portfolio a español" : "Switch the portfolio to English"}>
      {nextLanguage.toUpperCase()}
    </button>
  );
}

function WorkMenu({ active, hero = false }: { active: boolean; hero?: boolean }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <details className={`${styles.workMenu} ${hero ? styles.heroWorkMenu : ""}`}>
      <summary className={`${styles.navLink} ${hero ? styles.heroNavLink : ""} ${active ? styles.active : ""}`}>
        {isSpanish ? "PROYECTOS" : "WORK"} <span aria-hidden="true">▾</span>
      </summary>
      <div className={styles.categoryMenu}>
        {categories.map((category) => <a href={category.href} key={category.href}>{isSpanish ? category.es : category.en}</a>)}
      </div>
    </details>
  );
}

function Navigation({ active }: { active: ActiveSection }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <nav className={styles.navigation} aria-label="Navegación principal">
      <WorkMenu active={active === "work"} />
      <a className={`${styles.navLink} ${active === "about" ? styles.active : ""}`} href="#about">{isSpanish ? "SOBRE MÍ" : "ABOUT"}</a>
      <a className={`${styles.navLink} ${active === "contact" ? styles.active : ""}`} href="#contact">{isSpanish ? "CONTACTO" : "CONTACT"}</a>
      <LanguageToggle />
    </nav>
  );
}

function HeroNavigation() {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <nav className={styles.heroNavigation} aria-label="Entrada al portfolio">
      <Image className={styles.heroLogo} src="/assets/valma-logo.webp" width={1200} height={296} alt="VALMA" priority />
      <span className={styles.heroNavSpacer} aria-hidden="true" />
      <WorkMenu active={false} hero />
      <a className={`${styles.navLink} ${styles.heroNavLink}`} href="#about">{isSpanish ? "SOBRE MÍ" : "ABOUT"}</a>
      <a className={`${styles.navLink} ${styles.heroNavLink}`} href="#contact">{isSpanish ? "CONTACTO" : "CONTACT"}</a>
      <LanguageToggle hero />
    </nav>
  );
}

function FixedNavigation({ active, inverted }: { active: ActiveSection; inverted: boolean }) {
  const { language } = useLanguage();

  return (
    <motion.div className={`${styles.fixedNavigation} ${inverted ? styles.fixedNavigationInverted : ""}`} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
      <div className={styles.fixedNavigationGroup}>
        <a className={styles.fixedHome} href="#home" aria-label={language === "es" ? "Volver al inicio" : "Back to top"}><Image src="/assets/star.png" width={29} height={33} alt="" /></a>
        <Navigation active={active} />
      </div>
    </motion.div>
  );
}

function ContactTicker() {
  const items = Array.from({ length: 4 }, (_, index) => (
    <span className={styles.tickerItem} key={index}>
      <a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">@VALMA.GRAPHIC</a>
      <Image src="/assets/star.png" width={16} height={17} alt="" />
      <a href="mailto:vm.valentinamasso@gmail.com">VM.VALENTINAMASSO@GMAIL.COM</a>
      <Image src="/assets/star.png" width={16} height={17} alt="" />
    </span>
  ));

  return <div className={styles.ticker} aria-label="Datos de contacto"><div className={styles.tickerTrack}><div className={styles.tickerSequence}>{items}</div><div className={styles.tickerSequence} aria-hidden="true">{items}</div></div></div>;
}

function ProjectHeader({ first, second, id, contents }: { first: string; second: string; id: string; contents: string }) {
  const { language } = useLanguage();

  return (
    <header className={styles.projectHeader}>
      <div className={styles.projectHeroBody}>
        <p className={styles.projectContents}>{contents}</p>
        <h2 id={id}><span>{first}</span><span>{second}</span></h2>
      </div>
      <a href={`#${id}-project`} className={styles.projectCue} aria-label={language === "es" ? "Ver el proyecto" : "View project"}><span aria-hidden="true">↓</span></a>
    </header>
  );
}

function MoreRail({ category, items, dark = false, idBase }: { category: string; items: RailItem[]; dark?: boolean; idBase: string }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <div className={`${styles.moreProjects} ${dark ? styles.moreProjectsDark : ""}`}>
      <div className={styles.moreHeading}><span>{isSpanish ? "MÁS EN" : "MORE IN"} {category}</span></div>
      <div className={styles.projectRail}>
        {items.map((item, index) => {
          const itemTitle = isSpanish ? item.titleEs ?? item.title : item.title;
          const itemCategory = isSpanish ? item.categoryEs ?? item.category : item.category;

          return (
          <article className={`${styles.railCard} ${styles[`rail${item.size[0].toUpperCase()}${item.size.slice(1)}`]}`} id={`${idBase}-${index}`} key={`${category}-${item.title}`}>
            <div className={`${styles.railVisual} ${item.artwork ? styles[`railArtwork${item.artwork[0].toUpperCase()}${item.artwork.slice(1)}`] : ""}`}>
              {item.src ? <Image src={item.src} fill sizes="(max-width: 700px) 80vw, 520px" alt="" /> : <strong>{itemTitle}</strong>}
            </div>
            <h3>{itemTitle}</h3>
            <p>{itemCategory} / {item.year}</p>
          </article>
          );
        })}
      </div>
    </div>
  );
}

function MediaLightbox({ images, initialIndex, label, onClose }: { images: string[]; initialIndex: number; label: string; onClose: () => void }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [index, setIndex] = useState(initialIndex);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const move = (direction: number) => setIndex((current) => (current + direction + images.length) % images.length);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && images.length > 1) setIndex((current) => (current - 1 + images.length) % images.length);
      if (event.key === "ArrowRight" && images.length > 1) setIndex((current) => (current + 1) % images.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, onClose]);

  return (
    <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={label} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={styles.lightboxPanel}>
        <div className={styles.lightboxImage}><Image src={images[index]} fill sizes="94vw" alt={`${label}, ${isSpanish ? "pieza" : "piece"} ${index + 1}`} priority /></div>
        {images.length > 1 && <div className={styles.lightboxNavigation}><button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Pieza anterior" : "Previous piece"}>←</button><button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Pieza siguiente" : "Next piece"}>→</button></div>}
        <button className={styles.lightboxClose} ref={closeButtonRef} type="button" onClick={onClose} aria-label={isSpanish ? "Cerrar imagen" : "Close image"}>×</button>
      </div>
    </div>
  );
}

function StoryPhone() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [storyIndex, setStoryIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setStoryIndex((current) => (current + 1) % vicioStories.length), 3600);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction: number) => setStoryIndex((current) => (current + direction + vicioStories.length) % vicioStories.length);

  return (
    <div className={styles.storyColumn}>
      <div className={styles.storyPhone}>
        <div className={styles.phoneNotch} />
        <Image key={vicioStories[storyIndex]} src={vicioStories[storyIndex]} fill sizes="280px" alt={`${isSpanish ? "Historia" : "Story"} ${storyIndex + 1} ${isSpanish ? "de" : "by"} VICIO`} />
        <div className={styles.storyProgress}>{vicioStories.map((_, index) => <i className={index === storyIndex ? styles.storyProgressActive : ""} key={index} />)}</div>
      </div>
      <div className={styles.carouselControls}>
        <button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Historia anterior" : "Previous story"}>←</button>
        <button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Historia siguiente" : "Next story"}>→</button>
      </div>
    </div>
  );
}

function SocialFeed({ onOpen }: { onOpen: (images: string[], index: number, label: string) => void }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const openPost = (index: number) => {
    if (index <= 2) onOpen(vicioFeed.slice(0, 3), index, "VICIO — TOP 3 BURGERS");
    else onOpen([vicioFeed[index]], 0, `VICIO — POST ${String(index + 1).padStart(2, "0")}`);
  };

  return (
    <div className={styles.feedViewport} aria-label={isSpanish ? "Feed animado de VICIO" : "Animated VICIO feed"}>
      <div className={styles.feedTrack}>
        {[0, 1].map((sequence) => (
          <div className={styles.feedSequence} aria-hidden={sequence === 1} key={sequence}>
            {vicioFeed.map((src, index) => <button className={styles.feedPost} type="button" tabIndex={sequence === 1 ? -1 : 0} onClick={() => openPost(index)} aria-label={`${isSpanish ? "Ampliar posteo" : "Open post"} ${index + 1} ${isSpanish ? "de" : "by"} VICIO${index <= 2 ? ", Top 3 Burgers" : ""}`} key={`${sequence}-${src}`}><Image src={src} fill sizes="(max-width: 700px) 31vw, 230px" alt={sequence === 0 ? `${isSpanish ? "Posteo" : "Post"} ${index + 1} ${isSpanish ? "de" : "by"} VICIO` : ""} /><span aria-hidden="true">↗</span></button>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialMediaSection() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; label: string } | null>(null);
  const railItems: RailItem[] = [
    { title: "VICIO", category: "SOCIAL MEDIA", categoryEs: "REDES SOCIALES", year: "2025", size: "wide", src: "/projects/vicio/feed-02.jpg" },
    { title: "CONTENT SYSTEM", titleEs: "SISTEMA DE CONTENIDOS", category: "SOCIAL MEDIA", categoryEs: "REDES SOCIALES", year: "2025", size: "narrow", src: "/projects/vicio/story-03.jpg" },
    { title: "NEXT CAMPAIGN", titleEs: "PRÓXIMA CAMPAÑA", category: "SOCIAL MEDIA", categoryEs: "REDES SOCIALES", year: "20—", size: "medium", artwork: "sky" },
    { title: "NEXT PROJECT", titleEs: "PRÓXIMO PROYECTO", category: "SOCIAL MEDIA", categoryEs: "REDES SOCIALES", year: "20—", size: "wide", artwork: "cream" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.socialSection}`} id="social-media" aria-labelledby="social-title">
      <ProjectHeader first={isSpanish ? "REDES" : "SOCIAL"} second={isSpanish ? "SOCIALES" : "MEDIA"} id="social-title" contents={isSpanish ? "PUBLICACIONES · HISTORIAS · CARRUSELES · REELS" : "FEEDS · STORIES · CAROUSELS · REELS"} />
      <div className={styles.socialProject} id="social-title-project">
        <div className={styles.caseCopy}>
          <span className={styles.projectNumber}>VICIO / 2025</span>
          <h3>{isSpanish ? <>UN FEED CON<br />APETITO.</> : <>A FEED WITH<br />AN APPETITE.</>}</h3>
          <p>{isSpanish ? "Un sistema de contenidos dinámico diseñado para VICIO. La grilla 4:5 mantiene el feed reconocible, mientras las historias introducen un ritmo más rápido y espontáneo." : "A dynamic content system designed for VICIO. The 4:5 grid keeps the feed recognizable while stories introduce a faster, more spontaneous rhythm."}</p>
          <dl><div><dt>{isSpanish ? "ROL" : "ROLE"}</dt><dd>{isSpanish ? "Dirección de arte · sistema de grilla · diseño de contenidos" : "Art direction · grid system · content design"}</dd></div><div><dt>{isSpanish ? "ENTREGABLES" : "DELIVERABLES"}</dt><dd>{isSpanish ? "Publicaciones · historias · contenido promocional" : "Feed posts · stories · promotional content"}</dd></div></dl>
        </div>
        <div className={styles.socialShowcase}>
          <div className={styles.feedColumn}><SocialFeed onOpen={(images, index, label) => setLightbox({ images, index, label })} /></div>
          <StoryPhone />
        </div>
      </div>
      <MoreRail category={isSpanish ? "REDES SOCIALES" : "SOCIAL MEDIA"} items={railItems} idBase="social-more" dark />
      {lightbox && <MediaLightbox key={`${lightbox.label}-${lightbox.index}`} images={lightbox.images} initialIndex={lightbox.index} label={lightbox.label} onClose={() => setLightbox(null)} />}
    </section>
  );
}

type UxScreen = { eyebrow: string; title: string; copy: string; action: string };
const uxScreens: Record<Language, UxScreen[]> = {
  en: [
    { eyebrow: "DISCOVER", title: "Your weekly selection.", copy: "Fresh produce from independent farms, delivered when it works for you.", action: "EXPLORE BASKETS" },
    { eyebrow: "CHOOSE", title: "Build your basket.", copy: "Select a size and adapt every delivery to your routine.", action: "CHOOSE MEDIUM" },
    { eyebrow: "SCHEDULE", title: "Pick a delivery day.", copy: "Available windows update according to your neighborhood.", action: "THURSDAY · 18:00" },
    { eyebrow: "CHECKOUT", title: "Ready for the week.", copy: "Review your order, delivery information and payment before confirming.", action: "CONFIRM ORDER" },
  ],
  es: [
    { eyebrow: "DESCUBRÍ", title: "Tu selección semanal.", copy: "Productos frescos de granjas independientes, entregados cuando mejor te resulte.", action: "EXPLORAR CANASTAS" },
    { eyebrow: "ELEGÍ", title: "Armá tu canasta.", copy: "Seleccioná un tamaño y adaptá cada entrega a tu rutina.", action: "ELEGIR MEDIANA" },
    { eyebrow: "PROGRAMÁ", title: "Elegí un día de entrega.", copy: "Los horarios disponibles se actualizan según tu barrio.", action: "JUEVES · 18:00" },
    { eyebrow: "FINALIZÁ", title: "Todo listo para la semana.", copy: "Revisá tu pedido, la información de entrega y el pago antes de confirmar.", action: "CONFIRMAR PEDIDO" },
  ],
};

function PrototypeDevice({ screen, compact, onNext }: { screen: UxScreen; compact?: boolean; onNext: () => void }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <div className={`${styles.productDevice} ${compact ? styles.productPhone : styles.productDesktop}`}>
      <div className={styles.deviceChrome}><i /><i /><i /><span>greenandgo.app</span></div>
      <div className={styles.prototypeScreen}>
        <header><strong>G&amp;G</strong><nav>{isSpanish ? "TIENDA   GRANJAS   CUENTA" : "SHOP   FARMS   ACCOUNT"}</nav></header>
        <div className={styles.prototypeContent}>
          <div className={styles.prototypeImage}><i /></div>
          <div className={styles.prototypeCopy}><span>{screen.eyebrow}</span><h4>{screen.title}</h4><p>{screen.copy}</p><button type="button" onClick={onNext}>{screen.action} →</button></div>
        </div>
      </div>
    </div>
  );
}

function ProductPrototype() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [step, setStep] = useState(0);
  const screens = uxScreens[language];
  const screen = screens[step];

  const move = (direction: number) => setStep((current) => (current + direction + screens.length) % screens.length);

  return (
    <div className={styles.prototypeArea}>
      <div className={styles.prototypeHeading}>
        <a className={styles.fullProjectLink} href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">{isSpanish ? "VER PROYECTO COMPLETO" : "VIEW FULL PROJECT"} ↗</a>
      </div>
      <div className={styles.devicePair}>
        <div className={styles.desktopComputer}><PrototypeDevice screen={screen} onNext={() => move(1)} /></div>
        <PrototypeDevice screen={screen} compact onNext={() => move(1)} />
      </div>
      <div className={styles.prototypeNavigation}>
        <button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Pantalla anterior" : "Previous screen"}>←</button>
        <div>{screens.map((_, index) => <button className={index === step ? styles.prototypeDotActive : ""} type="button" onClick={() => setStep(index)} aria-label={`${isSpanish ? "Ir al paso" : "Go to step"} ${index + 1}`} key={index} />)}</div>
        <button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Pantalla siguiente" : "Next screen"}>→</button>
      </div>
    </div>
  );
}

function UxUiSection() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const railItems: RailItem[] = [
    { title: "GREEN & GO", category: "UX / UI", year: "2026", size: "wide", artwork: "sky" },
    { title: "MOBILE APP", titleEs: "APP MÓVIL", category: "UX / UI", year: "2025", size: "narrow", artwork: "wine" },
    { title: "WEB PLATFORM", titleEs: "PLATAFORMA WEB", category: "UX / UI", year: "2025", size: "wide", artwork: "cream" },
    { title: "NEXT PRODUCT", titleEs: "PRÓXIMO PRODUCTO", category: "UX / UI", year: "20—", size: "medium", artwork: "sky" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.uxSection}`} id="ux-ui" aria-labelledby="ux-title">
      <ProjectHeader first="UX / UI" second={isSpanish ? "DISEÑO" : "DESIGN"} id="ux-title" contents={isSpanish ? "APPS MÓVILES · WEBS RESPONSIVAS · FLUJOS DE PRODUCTO" : "MOBILE APPS · RESPONSIVE WEBS · PRODUCT FLOWS"} />
      <article className={styles.uxProject} id="ux-title-project">
        <div className={styles.uxIntro}>
          <div><span>GREEN &amp; GO / 2026</span><h3>{isSpanish ? <>DE PRODUCTORES LOCALES<br />A TU PUERTA.</> : <>FROM LOCAL FARMS<br />TO YOUR DOOR.</>}</h3></div>
          <div><p>{isSpanish ? "Diseño UX/UI integral para un servicio de productos orgánicos que conecta productores sustentables con consumidores urbanos. Las versiones de escritorio y móvil avanzan juntas por el mismo flujo." : "End-to-end UX/UI for an organic-delivery product connecting sustainable producers with urban consumers. Desktop and mobile stay visible together and move through the same product flow."}</p><dl><div><dt>{isSpanish ? "ROL" : "ROLE"}</dt><dd>{isSpanish ? "Investigación UX · arquitectura de información · prototipado · sistema UI" : "UX research · information architecture · prototyping · UI system"}</dd></div><div><dt>{isSpanish ? "FLUJO" : "FLOW"}</dt><dd>{isSpanish ? "Descubrir · configurar · programar · finalizar compra" : "Discover · configure · schedule · checkout"}</dd></div></dl></div>
        </div>
        <ProductPrototype />
      </article>
      <MoreRail category="UX / UI" items={railItems} idBase="ux-more" />
    </section>
  );
}

function BrandingSection() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railItems: RailItem[] = [
    { title: "VNT AGENCIA", category: "BRAND IDENTITY", categoryEs: "IDENTIDAD DE MARCA", year: "2025", size: "wide", src: "/projects/vnt/mockup-sign.webp" },
    { title: "VNT SYSTEM", titleEs: "SISTEMA VNT", category: "BRAND IDENTITY", categoryEs: "IDENTIDAD DE MARCA", year: "2025", size: "narrow", src: "/projects/vnt/brand-pattern.webp" },
    { title: "NEXT IDENTITY", titleEs: "PRÓXIMA IDENTIDAD", category: "BRAND IDENTITY", categoryEs: "IDENTIDAD DE MARCA", year: "20—", size: "medium", artwork: "sky" },
    { title: "NEXT PROJECT", titleEs: "PRÓXIMO PROYECTO", category: "BRAND IDENTITY", categoryEs: "IDENTIDAD DE MARCA", year: "20—", size: "wide", artwork: "cream" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.brandSection}`} id="branding" aria-labelledby="brand-title">
      <ProjectHeader first={isSpanish ? "IDENTIDAD" : "BRAND"} second={isSpanish ? "DE MARCA" : "IDENTITY"} id="brand-title" contents={isSpanish ? "IDENTIDADES · MANUALES · APLICACIONES · PACKAGING" : "IDENTITIES · GUIDELINES · APPLICATIONS · PACKAGING"} />
      <article className={styles.brandProject} id="brand-title-project">
        <div className={styles.brandCopy}>
          <span>VNT AGENCIA / 2025</span>
          <h3>{isSpanish ? <>UNA IDENTIDAD CREADA<br />PARA AVANZAR.</> : <>AN IDENTITY BUILT<br />TO MOVE FORWARD.</>}</h3>
          <p>{isSpanish ? "Identidad visual para una agencia digital. El sistema transforma el símbolo inspirado en una flecha en un lenguaje flexible para comunicación, papelería y aplicaciones físicas." : "Visual identity for a digital agency. The system turns the arrow-like symbol into a flexible language across communication, stationery and physical applications."}</p>
          <dl><div><dt>{isSpanish ? "ROL" : "ROLE"}</dt><dd>{isSpanish ? "Estrategia · identidad · sistema visual · aplicaciones" : "Strategy · identity · visual system · applications"}</dd></div></dl>
        </div>
        <div className={styles.brandMosaicViewport} aria-label="Piezas de la identidad visual de VNT">
          <div className={styles.brandMosaic}>
            {vntSlides.map((slide, index) => <button className={`${styles.brandTile} ${slide.fit === "contain" ? styles.brandTileContain : ""}`} type="button" onClick={() => setLightboxIndex(index)} aria-label={`Ampliar ${slide.alt}`} key={slide.src}><Image src={slide.src} fill sizes="(max-width: 700px) 88vw, 760px" alt={slide.alt} /><span aria-hidden="true">↗</span></button>)}
          </div>
        </div>
      </article>
      <MoreRail category={isSpanish ? "IDENTIDAD DE MARCA" : "BRAND IDENTITY"} items={railItems} idBase="brand-more" dark />
      {lightboxIndex !== null && <MediaLightbox images={vntSlides.map((slide) => slide.src)} initialIndex={lightboxIndex} label="VNT — BRAND IDENTITY" onClose={() => setLightboxIndex(null)} />}
    </section>
  );
}

const graphicSlides = [
  { title: "MULHOLLAND", meta: "FILM POSTER", metaEs: "AFICHE DE CINE", className: "graphicMulholland" },
  { title: "DISTORT", meta: "TYPOGRAPHIC STUDY", metaEs: "ESTUDIO TIPOGRÁFICO", className: "graphicDistort" },
  { title: "FRAME", meta: "EDITORIAL VARIATION", metaEs: "VARIACIÓN EDITORIAL", className: "graphicFrame" },
] as const;

function GraphicCarousel() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [slide, setSlide] = useState(0);
  const current = graphicSlides[slide];
  const move = (direction: number) => setSlide((value) => (value + direction + graphicSlides.length) % graphicSlides.length);

  return (
    <div className={styles.graphicViewer}>
      <div className={styles.graphicViewerTop}><span>{isSpanish ? current.metaEs : current.meta}</span></div>
      <div className={`${styles.graphicPiece} ${styles[current.className]}`}><span>{current.title}</span><strong>{current.title === "MULHOLLAND" ? <>MUL<br />HOLL<br />AND.</> : current.title}</strong><i>VALMA / {isSpanish ? "SISTEMA GRÁFICO" : "GRAPHIC SYSTEM"}</i></div>
      <div className={styles.graphicControls}><button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Pieza anterior" : "Previous piece"}>←</button><button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Pieza siguiente" : "Next piece"}>→</button></div>
    </div>
  );
}

function GraphicSystemsSection() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const railItems: RailItem[] = [
    { title: "MULHOLLAND DR.", category: "GRAPHIC SYSTEM", categoryEs: "SISTEMA GRÁFICO", year: "2025", size: "narrow", artwork: "wine" },
    { title: "ESOTERIC KIT", titleEs: "KIT ESOTÉRICO", category: "GRAPHIC SYSTEM", categoryEs: "SISTEMA GRÁFICO", year: "2025", size: "wide", artwork: "sky" },
    { title: "EDITORIAL SERIES", titleEs: "SERIE EDITORIAL", category: "GRAPHIC SYSTEM", categoryEs: "SISTEMA GRÁFICO", year: "2024", size: "medium", artwork: "cream" },
    { title: "NEXT SYSTEM", titleEs: "PRÓXIMO SISTEMA", category: "GRAPHIC SYSTEM", categoryEs: "SISTEMA GRÁFICO", year: "20—", size: "wide", artwork: "wine" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.graphicSection}`} id="graphic-systems" aria-labelledby="graphic-title">
      <ProjectHeader first={isSpanish ? "SISTEMAS" : "GRAPHIC"} second={isSpanish ? "GRÁFICOS" : "SYSTEMS"} id="graphic-title" contents={isSpanish ? "AFICHES · EDITORIAL · SISTEMAS VISUALES" : "POSTERS · EDITORIAL · VISUAL SYSTEMS"} />
      <article className={styles.graphicProject} id="graphic-title-project">
        <div className={styles.graphicCopy}>
          <span>MULHOLLAND DR. / 2025</span>
          <h3>{isSpanish ? <>UN CONCEPTO.<br />UNA FAMILIA DE PIEZAS.</> : <>ONE CONCEPT.<br />A FAMILY OF PIECES.</>}</h3>
          <p>{isSpanish ? "Una deconstrucción gráfica de la película que traduce su narrativa fragmentada en un sistema visual repetible. La ventana de la derecha permite que cada proyecto reúna una o varias piezas terminadas." : "A graphic deconstruction of the film, translating its fragmented narrative into a repeatable visual system. The window at the right lets each project hold one or many finished pieces."}</p>
          <dl><div><dt>{isSpanish ? "FORMATO" : "FORMAT"}</dt><dd>{isSpanish ? "Afiches · piezas editoriales · estudios tipográficos" : "Posters · editorial pieces · typographic studies"}</dd></div><div><dt>{isSpanish ? "SISTEMA" : "SYSTEM"}</dt><dd>{isSpanish ? "Cortar · repetir · distorsionar · reencuadrar" : "Cut · repeat · distort · reframe"}</dd></div></dl>
        </div>
        <GraphicCarousel />
      </article>
      <MoreRail category={isSpanish ? "SISTEMAS GRÁFICOS" : "GRAPHIC SYSTEMS"} items={railItems} idBase="graphic-more" dark />
    </section>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [showFixedNav, setShowFixedNav] = useState(false);
  const [activeSection, setActiveSection] = useState<ActiveSection>("about");
  const [invertNavigation, setInvertNavigation] = useState(false);

  useEffect(() => {
    let animationFrame = 0;
    let hashTimer = 0;

    const updateNavigation = () => {
      animationFrame = 0;
      const hero = document.getElementById("home");
      const firstProject = document.getElementById("social-media");
      const contact = document.getElementById("contact");
      const darkSections = ["social-media", "branding", "graphic-systems"].map((id) => document.getElementById(id));
      const marker = window.scrollY + window.innerHeight * 0.32;
      const navMarker = window.scrollY + 72;

      setShowFixedNav(window.scrollY >= (hero?.offsetHeight ?? window.innerHeight) - 80);
      setInvertNavigation(darkSections.some((section) => section && navMarker >= section.offsetTop && navMarker < section.offsetTop + section.offsetHeight));

      if (contact && marker >= contact.offsetTop) setActiveSection("contact");
      else if (firstProject && marker >= firstProject.offsetTop) setActiveSection("work");
      else setActiveSection("about");
    };

    const scheduleUpdate = () => { if (!animationFrame) animationFrame = window.requestAnimationFrame(updateNavigation); };
    const alignHash = () => {
      window.clearTimeout(hashTimer);
      hashTimer = window.setTimeout(() => {
        const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
        target?.scrollIntoView({ block: "start" });
        updateNavigation();
      }, 80);
    };
    updateNavigation();
    const initialNavigationTimer = window.setTimeout(updateNavigation, 250);
    const initialHashTimer = window.setTimeout(alignHash, 450);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", alignHash);

    return () => {
      window.clearTimeout(initialNavigationTimer);
      window.clearTimeout(initialHashTimer);
      window.clearTimeout(hashTimer);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", alignHash);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const isSpanish = language === "es";

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage: () => setLanguage((current) => current === "en" ? "es" : "en") }}>
    <main className={styles.page} lang={language}>
      {showFixedNav && <FixedNavigation active={activeSection} inverted={invertNavigation} />}
      <section className={styles.hero} id="home" aria-labelledby="portfolio-title">
        <div className={styles.heroTopline}><span>VALENTINA MASSÓ</span><span>{isSpanish ? "DISEÑO GRÁFICO" : "GRAPHIC DESIGN"}</span></div>
        <motion.h1 className={styles.heroTitle} id="portfolio-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>PORTFOLIO</motion.h1>
        <HeroNavigation />
        <div className={styles.heroFooter}><span>25 // 26</span><span>[ {isSpanish ? "TRABAJOS SELECCIONADOS" : "SELECTED WORK"} ]</span></div>
        <ContactTicker />
      </section>

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <motion.h2 className={styles.aboutTitle} id="about-title" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}><span>{isSpanish ? "LA" : "THE"}</span><span>{isSpanish ? "DISEÑADORA" : "DESIGNER___"}</span></motion.h2>
        <div className={styles.aboutGrid}>
          <div className={styles.portrait} aria-label={isSpanish ? "Retrato de Valentina" : "Portrait of Valentina"}><Image src="/assets/portrait.png" fill sizes="(max-width: 700px) 100vw, 28vw" alt="" /></div>
          <div className={styles.bio}>
            <div><h3>_VALENTINA MASSO_</h3><p>{isSpanish ? "Soy estudiante de Diseño Gráfico en Argentina. Creo identidades y piezas digitales que comunican con claridad y personalidad. Mi trabajo se enfoca en branding, redes sociales y diseño UX/UI, buscando soluciones visuales auténticas que conecten de forma directa con cada audiencia." : "I’m a Graphic Design student based in Argentina. I create identities and digital pieces that communicate with clarity and personality. My work focuses on branding, social media, and UX/UI, with an emphasis on authentic visual solutions that connect directly with each audience."}</p></div>
            <div><h3>{isSpanish ? "CONTACTO" : "CONTACT INFO"}</h3><a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><div className={styles.socialLinks}><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a></div></div>
          </div>
          <div className={styles.skills}>
            <div><h3>{isSpanish ? "HERRAMIENTAS" : "TECHNICAL SKILLS"}</h3><ul className={styles.toolList} aria-label={isSpanish ? "Herramientas de diseño" : "Design tools"}>{tools.map((tool) => <li className={tool.name === "Adobe Illustrator" ? styles.toolIllustrator : tool.name === "Figma" ? styles.toolFigma : undefined} key={tool.name} title={tool.name}><Image src={tool.image} width={56} height={56} alt={tool.name} /></li>)}</ul></div>
            <div><h3>{isSpanish ? "IDIOMAS" : "LANGUAGES"}</h3><p>{isSpanish ? <>Español - Nativo<br />Inglés - Avanzado</> : <>Spanish - Native<br />English - Advanced</>}</p></div>
          </div>
        </div>
      </section>

      <SocialMediaSection />
      <UxUiSection />
      <BrandingSection />
      <GraphicSystemsSection />

      <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
        <div className={styles.contactTopline}>
          <span>[ {isSpanish ? "DISPONIBLE PARA PROYECTOS" : "AVAILABLE FOR PROJECTS"} ]</span>
          <span>BUENOS AIRES · ARGENTINA</span>
        </div>
        <div className={styles.contactMain}>
          <div>
            <p>{isSpanish ? "¿TENÉS UNA IDEA EN MENTE?" : "HAVE AN IDEA IN MIND?"}</p>
            <h2 id="contact-title">{isSpanish ? <>HAGAMOS ALGO<br />MEMORABLE.</> : <>LET&apos;S MAKE SOMETHING<br />MEMORABLE.</>}</h2>
          </div>
          <div className={styles.contactAction}>
            <p>{isSpanish ? "Contame sobre tu proyecto, tus objetivos y qué necesitás comunicar. Pensemos juntos una solución visual con identidad." : "Tell me about your project, your goals and what you need to communicate. Let’s shape a visual solution with a clear identity."}</p>
            <a className={styles.contactCta} href="mailto:vm.valentinamasso@gmail.com?subject=Nuevo%20proyecto%20para%20VALMA">{isSpanish ? "HABLEMOS" : "LET’S TALK"}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <footer className={styles.contactFooter}>
          <a className={styles.contactBrand} href="#home" aria-label={isSpanish ? "Volver al inicio" : "Back to top"}><Image className={styles.contactLogo} src="/assets/valma-logo2.png" width={4167} height={1024} alt="VALMA" /><span>GRAPHIC DESIGN · UX/UI · BRANDING</span></a>
          <nav className={styles.contactSocials} aria-label={isSpanish ? "Contacto y redes" : "Contact and social links"}>
            <a href="mailto:vm.valentinamasso@gmail.com">EMAIL</a>
            <a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LINKEDIN</a>
            <a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">BEHANCE</a>
            <a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">INSTAGRAM</a>
          </nav>
          <div className={styles.contactBottom}>
            <span>© 2026 VALENTINA MASSÓ</span>
            <a href="#home">{isSpanish ? "VOLVER ARRIBA" : "BACK TO TOP"} ↑</a>
          </div>
        </footer>
      </section>
    </main>
    </LanguageContext.Provider>
  );
}
