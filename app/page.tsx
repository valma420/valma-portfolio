"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const categories = [
  { label: "Social Media", href: "#social-media" },
  { label: "UX/UI", href: "#ux-ui" },
  { label: "Branding", href: "#branding" },
  { label: "Graphic Systems", href: "#graphic-systems" },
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
type RailItem = { title: string; category: string; year: string; size: "narrow" | "medium" | "wide"; src?: string; artwork?: "wine" | "sky" | "cream" };

function WorkMenu({ active, hero = false }: { active: boolean; hero?: boolean }) {
  return (
    <details className={`${styles.workMenu} ${hero ? styles.heroWorkMenu : ""}`}>
      <summary className={`${styles.navLink} ${hero ? styles.heroNavLink : ""} ${active ? styles.active : ""}`}>
        WORK <span aria-hidden="true">▾</span>
      </summary>
      <div className={styles.categoryMenu}>
        {categories.map((category) => <a href={category.href} key={category.href}>{category.label}</a>)}
      </div>
    </details>
  );
}

function Navigation({ active }: { active: ActiveSection }) {
  return (
    <nav className={styles.navigation} aria-label="Navegación principal">
      <WorkMenu active={active === "work"} />
      <a className={`${styles.navLink} ${active === "about" ? styles.active : ""}`} href="#about">ABOUT</a>
      <a className={`${styles.navLink} ${active === "contact" ? styles.active : ""}`} href="#contact">CONTACT</a>
    </nav>
  );
}

function HeroNavigation() {
  return (
    <nav className={styles.heroNavigation} aria-label="Entrada al portfolio">
      <Image className={styles.heroLogo} src="/assets/valma-logo.webp" width={1200} height={296} alt="VALMA" priority />
      <span className={styles.heroNavSpacer} aria-hidden="true" />
      <WorkMenu active={false} hero />
      <a className={`${styles.navLink} ${styles.heroNavLink}`} href="#about">ABOUT</a>
      <a className={`${styles.navLink} ${styles.heroNavLink}`} href="#contact">CONTACT</a>
    </nav>
  );
}

function FixedNavigation({ active, inverted }: { active: ActiveSection; inverted: boolean }) {
  return (
    <motion.div className={`${styles.fixedNavigation} ${inverted ? styles.fixedNavigationInverted : ""}`} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
      <div className={styles.fixedNavigationGroup}>
        <a className={styles.fixedHome} href="#home" aria-label="Volver al inicio"><Image src="/assets/star.png" width={29} height={33} alt="" /></a>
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
  return (
    <header className={styles.projectHeader}>
      <div className={styles.projectHeroBody}>
        <p className={styles.projectContents}>{contents}</p>
        <h2 id={id}><span>{first}</span><span>{second}</span></h2>
      </div>
      <a href={`#${id}-project`} className={styles.projectCue} aria-label="Ver el proyecto"><span aria-hidden="true">↓</span></a>
    </header>
  );
}

function ProjectSwitcher({ previous, next }: { previous: { href: string; label: string }; next: { href: string; label: string } }) {
  return (
    <nav className={styles.projectSwitcher} aria-label="Cambiar de proyecto">
      <a href={previous.href} aria-label={`Proyecto anterior: ${previous.label}`}>←</a>
      <a href={next.href} aria-label={`Proyecto siguiente: ${next.label}`}>→</a>
    </nav>
  );
}

function MoreRail({ category, items, dark = false, idBase }: { category: string; items: RailItem[]; dark?: boolean; idBase: string }) {
  return (
    <div className={`${styles.moreProjects} ${dark ? styles.moreProjectsDark : ""}`}>
      <div className={styles.moreHeading}><span>MORE IN {category}</span><span aria-hidden="true">→</span></div>
      <div className={styles.projectRail}>
        {items.map((item, index) => (
          <article className={`${styles.railCard} ${styles[`rail${item.size[0].toUpperCase()}${item.size.slice(1)}`]}`} id={`${idBase}-${index}`} key={`${category}-${item.title}`}>
            <div className={`${styles.railVisual} ${item.artwork ? styles[`railArtwork${item.artwork[0].toUpperCase()}${item.artwork.slice(1)}`] : ""}`}>
              {item.src ? <Image src={item.src} fill sizes="(max-width: 700px) 80vw, 520px" alt="" /> : <strong>{item.title}</strong>}
            </div>
            <h3>{item.title}</h3>
            <p>{item.category} / {item.year}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function MediaLightbox({ images, initialIndex, label, onClose }: { images: string[]; initialIndex: number; label: string; onClose: () => void }) {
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
        <div className={styles.lightboxImage}><Image src={images[index]} fill sizes="94vw" alt={`${label}, pieza ${index + 1}`} priority /></div>
        {images.length > 1 && <div className={styles.lightboxNavigation}><button type="button" onClick={() => move(-1)} aria-label="Pieza anterior">←</button><button type="button" onClick={() => move(1)} aria-label="Pieza siguiente">→</button></div>}
        <button className={styles.lightboxClose} ref={closeButtonRef} type="button" onClick={onClose} aria-label="Cerrar imagen">×</button>
      </div>
    </div>
  );
}

function StoryPhone() {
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
        <Image key={vicioStories[storyIndex]} src={vicioStories[storyIndex]} fill sizes="280px" alt={`Historia ${storyIndex + 1} de VICIO`} />
        <div className={styles.storyProgress}>{vicioStories.map((_, index) => <i className={index === storyIndex ? styles.storyProgressActive : ""} key={index} />)}</div>
      </div>
      <div className={styles.carouselControls}>
        <button type="button" onClick={() => move(-1)} aria-label="Historia anterior">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Historia siguiente">→</button>
      </div>
    </div>
  );
}

function SocialFeed({ onOpen }: { onOpen: (images: string[], index: number, label: string) => void }) {
  const openPost = (index: number) => {
    if (index <= 2) onOpen(vicioFeed.slice(0, 3), index, "VICIO — TOP 3 BURGERS");
    else onOpen([vicioFeed[index]], 0, `VICIO — POST ${String(index + 1).padStart(2, "0")}`);
  };

  return (
    <div className={styles.feedViewport} aria-label="Feed animado de VICIO">
      <div className={styles.feedTrack}>
        {[0, 1].map((sequence) => (
          <div className={styles.feedSequence} aria-hidden={sequence === 1} key={sequence}>
            {vicioFeed.map((src, index) => <button className={styles.feedPost} type="button" tabIndex={sequence === 1 ? -1 : 0} onClick={() => openPost(index)} aria-label={`Ampliar posteo ${index + 1} de VICIO${index <= 2 ? ", carrusel Top 3 Burgers" : ""}`} key={`${sequence}-${src}`}><Image src={src} fill sizes="(max-width: 700px) 31vw, 230px" alt={sequence === 0 ? `Posteo ${index + 1} de VICIO` : ""} /><span aria-hidden="true">↗</span></button>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialMediaSection() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; label: string } | null>(null);
  const railItems: RailItem[] = [
    { title: "VICIO", category: "SOCIAL MEDIA", year: "2025", size: "wide", src: "/projects/vicio/feed-02.jpg" },
    { title: "CONTENT SYSTEM", category: "SOCIAL MEDIA", year: "2025", size: "narrow", src: "/projects/vicio/story-03.jpg" },
    { title: "NEXT CAMPAIGN", category: "SOCIAL MEDIA", year: "20—", size: "medium", artwork: "sky" },
    { title: "NEXT PROJECT", category: "SOCIAL MEDIA", year: "20—", size: "wide", artwork: "cream" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.socialSection}`} id="social-media" aria-labelledby="social-title">
      <ProjectHeader first="SOCIAL" second="MEDIA" id="social-title" contents="FEEDS · STORIES · CAROUSELS · REELS" />
      <div className={styles.socialProject} id="social-title-project">
        <div className={styles.caseCopy}>
          <span className={styles.projectNumber}>VICIO / 2025</span>
          <h3>A FEED WITH<br />AN APPETITE.</h3>
          <p>A dynamic content system designed for VICIO. The 4:5 grid keeps the feed recognizable while stories introduce a faster, more spontaneous rhythm.</p>
          <dl><div><dt>ROLE</dt><dd>Art direction · grid system · content design</dd></div><div><dt>DELIVERABLES</dt><dd>Feed posts · stories · promotional content</dd></div></dl>
        </div>
        <div className={styles.socialShowcase}>
          <div className={styles.feedColumn}><SocialFeed onOpen={(images, index, label) => setLightbox({ images, index, label })} /></div>
          <StoryPhone />
        </div>
      </div>
      <ProjectSwitcher previous={{ href: "#social-more-3", label: "Último proyecto de Social Media" }} next={{ href: "#social-more-1", label: "Siguiente proyecto de Social Media" }} />
      <MoreRail category="SOCIAL MEDIA" items={railItems} idBase="social-more" dark />
      {lightbox && <MediaLightbox key={`${lightbox.label}-${lightbox.index}`} images={lightbox.images} initialIndex={lightbox.index} label={lightbox.label} onClose={() => setLightbox(null)} />}
    </section>
  );
}

const uxScreens = [
  { eyebrow: "DISCOVER", title: "Your weekly selection.", copy: "Fresh produce from independent farms, delivered when it works for you.", action: "EXPLORE BASKETS" },
  { eyebrow: "CHOOSE", title: "Build your basket.", copy: "Select a size and adapt every delivery to your routine.", action: "CHOOSE MEDIUM" },
  { eyebrow: "SCHEDULE", title: "Pick a delivery day.", copy: "Available windows update according to your neighborhood.", action: "THURSDAY · 18:00" },
  { eyebrow: "CHECKOUT", title: "Ready for the week.", copy: "Review your order, delivery information and payment before confirming.", action: "CONFIRM ORDER" },
];

function PrototypeDevice({ screen, compact, onNext }: { screen: (typeof uxScreens)[number]; compact?: boolean; onNext: () => void }) {
  return (
    <div className={`${styles.productDevice} ${compact ? styles.productPhone : styles.productDesktop}`}>
      <div className={styles.deviceChrome}><i /><i /><i /><span>greenandgo.app</span></div>
      <div className={styles.prototypeScreen}>
        <header><strong>G&amp;G</strong><nav>SHOP&nbsp;&nbsp;&nbsp; FARMS&nbsp;&nbsp;&nbsp; ACCOUNT</nav></header>
        <div className={styles.prototypeContent}>
          <div className={styles.prototypeImage}><i /></div>
          <div className={styles.prototypeCopy}><span>{screen.eyebrow}</span><h4>{screen.title}</h4><p>{screen.copy}</p><button type="button" onClick={onNext}>{screen.action} →</button></div>
        </div>
      </div>
    </div>
  );
}

function ProductPrototype() {
  const [step, setStep] = useState(0);
  const screen = uxScreens[step];

  const move = (direction: number) => setStep((current) => (current + direction + uxScreens.length) % uxScreens.length);

  return (
    <div className={styles.prototypeArea}>
      <div className={styles.prototypeHeading}>
        <a className={styles.fullProjectLink} href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">VIEW FULL PROJECT ↗</a>
      </div>
      <div className={styles.devicePair}>
        <div className={styles.desktopComputer}><PrototypeDevice screen={screen} onNext={() => move(1)} /></div>
        <PrototypeDevice screen={screen} compact onNext={() => move(1)} />
      </div>
      <div className={styles.prototypeNavigation}>
        <button type="button" onClick={() => move(-1)} aria-label="Pantalla anterior">←</button>
        <div>{uxScreens.map((_, index) => <button className={index === step ? styles.prototypeDotActive : ""} type="button" onClick={() => setStep(index)} aria-label={`Ir al paso ${index + 1}`} key={index} />)}</div>
        <button type="button" onClick={() => move(1)} aria-label="Pantalla siguiente">→</button>
      </div>
    </div>
  );
}

function UxUiSection() {
  const railItems: RailItem[] = [
    { title: "GREEN & GO", category: "UX / UI", year: "2026", size: "wide", artwork: "sky" },
    { title: "MOBILE APP", category: "UX / UI", year: "2025", size: "narrow", artwork: "wine" },
    { title: "WEB PLATFORM", category: "UX / UI", year: "2025", size: "wide", artwork: "cream" },
    { title: "NEXT PRODUCT", category: "UX / UI", year: "20—", size: "medium", artwork: "sky" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.uxSection}`} id="ux-ui" aria-labelledby="ux-title">
      <ProjectHeader first="UX / UI" second="DESIGN" id="ux-title" contents="MOBILE APPS · RESPONSIVE WEBS · PRODUCT FLOWS" />
      <article className={styles.uxProject} id="ux-title-project">
        <div className={styles.uxIntro}>
          <div><span>GREEN &amp; GO / 2026</span><h3>FROM LOCAL FARMS<br />TO YOUR DOOR.</h3></div>
          <div><p>End-to-end UX/UI for an organic-delivery product connecting sustainable producers with urban consumers. Desktop and mobile stay visible together and move through the same product flow.</p><dl><div><dt>ROLE</dt><dd>UX research · information architecture · prototyping · UI system</dd></div><div><dt>FLOW</dt><dd>Discover · configure · schedule · checkout</dd></div></dl></div>
        </div>
        <ProductPrototype />
      </article>
      <ProjectSwitcher previous={{ href: "#ux-more-3", label: "Último proyecto de UX/UI" }} next={{ href: "#ux-more-1", label: "Siguiente proyecto de UX/UI" }} />
      <MoreRail category="UX / UI" items={railItems} idBase="ux-more" />
    </section>
  );
}

function BrandingSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railItems: RailItem[] = [
    { title: "VNT AGENCIA", category: "BRAND IDENTITY", year: "2025", size: "wide", src: "/projects/vnt/mockup-sign.webp" },
    { title: "VNT SYSTEM", category: "BRAND IDENTITY", year: "2025", size: "narrow", src: "/projects/vnt/brand-pattern.webp" },
    { title: "NEXT IDENTITY", category: "BRAND IDENTITY", year: "20—", size: "medium", artwork: "sky" },
    { title: "NEXT PROJECT", category: "BRAND IDENTITY", year: "20—", size: "wide", artwork: "cream" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.brandSection}`} id="branding" aria-labelledby="brand-title">
      <ProjectHeader first="BRAND" second="IDENTITY" id="brand-title" contents="IDENTITIES · GUIDELINES · APPLICATIONS · PACKAGING" />
      <article className={styles.brandProject} id="brand-title-project">
        <div className={styles.brandCopy}>
          <span>VNT AGENCIA / 2025</span>
          <h3>AN IDENTITY BUILT<br />TO MOVE FORWARD.</h3>
          <p>Visual identity for a digital agency. The system turns the arrow-like symbol into a flexible language across communication, stationery and physical applications.</p>
          <dl><div><dt>ROLE</dt><dd>Strategy · identity · visual system · applications</dd></div></dl>
        </div>
        <div className={styles.brandMosaicViewport} aria-label="Piezas de la identidad visual de VNT">
          <div className={styles.brandMosaic}>
            {vntSlides.map((slide, index) => <button className={`${styles.brandTile} ${slide.fit === "contain" ? styles.brandTileContain : ""}`} type="button" onClick={() => setLightboxIndex(index)} aria-label={`Ampliar ${slide.alt}`} key={slide.src}><Image src={slide.src} fill sizes="(max-width: 700px) 88vw, 760px" alt={slide.alt} /><span aria-hidden="true">↗</span></button>)}
          </div>
        </div>
      </article>
      <ProjectSwitcher previous={{ href: "#brand-more-3", label: "Último proyecto de Brand Identity" }} next={{ href: "#brand-more-1", label: "Siguiente proyecto de Brand Identity" }} />
      <MoreRail category="BRAND IDENTITY" items={railItems} idBase="brand-more" dark />
      {lightboxIndex !== null && <MediaLightbox images={vntSlides.map((slide) => slide.src)} initialIndex={lightboxIndex} label="VNT — BRAND IDENTITY" onClose={() => setLightboxIndex(null)} />}
    </section>
  );
}

const graphicSlides = [
  { title: "MULHOLLAND", meta: "FILM POSTER", className: "graphicMulholland" },
  { title: "DISTORT", meta: "TYPOGRAPHIC STUDY", className: "graphicDistort" },
  { title: "FRAME", meta: "EDITORIAL VARIATION", className: "graphicFrame" },
] as const;

function GraphicCarousel() {
  const [slide, setSlide] = useState(0);
  const current = graphicSlides[slide];
  const move = (direction: number) => setSlide((value) => (value + direction + graphicSlides.length) % graphicSlides.length);

  return (
    <div className={styles.graphicViewer}>
      <div className={styles.graphicViewerTop}><span>{current.meta}</span></div>
      <div className={`${styles.graphicPiece} ${styles[current.className]}`}><span>{current.title}</span><strong>{current.title === "MULHOLLAND" ? <>MUL<br />HOLL<br />AND.</> : current.title}</strong><i>VALMA / GRAPHIC SYSTEM</i></div>
      <div className={styles.graphicControls}><button type="button" onClick={() => move(-1)} aria-label="Pieza anterior">←</button><button type="button" onClick={() => move(1)} aria-label="Pieza siguiente">→</button></div>
    </div>
  );
}

function GraphicSystemsSection() {
  const railItems: RailItem[] = [
    { title: "MULHOLLAND DR.", category: "GRAPHIC SYSTEM", year: "2025", size: "narrow", artwork: "wine" },
    { title: "ESOTERIC KIT", category: "GRAPHIC SYSTEM", year: "2025", size: "wide", artwork: "sky" },
    { title: "EDITORIAL SERIES", category: "GRAPHIC SYSTEM", year: "2024", size: "medium", artwork: "cream" },
    { title: "NEXT SYSTEM", category: "GRAPHIC SYSTEM", year: "20—", size: "wide", artwork: "wine" },
  ];

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.graphicSection}`} id="graphic-systems" aria-labelledby="graphic-title">
      <ProjectHeader first="GRAPHIC" second="SYSTEMS" id="graphic-title" contents="POSTERS · EDITORIAL · CAMPAIGNS · VISUAL SYSTEMS" />
      <article className={styles.graphicProject} id="graphic-title-project">
        <div className={styles.graphicCopy}>
          <span>MULHOLLAND DR. / 2025</span>
          <h3>ONE CONCEPT.<br />A FAMILY OF PIECES.</h3>
          <p>A graphic deconstruction of the film, translating its fragmented narrative into a repeatable visual system. The window at the right lets each project hold one or many finished pieces.</p>
          <dl><div><dt>FORMAT</dt><dd>Posters · editorial pieces · typographic studies</dd></div><div><dt>SYSTEM</dt><dd>Cut · repeat · distort · reframe</dd></div></dl>
        </div>
        <GraphicCarousel />
      </article>
      <ProjectSwitcher previous={{ href: "#graphic-more-3", label: "Último proyecto de Graphic Systems" }} next={{ href: "#graphic-more-1", label: "Siguiente proyecto de Graphic Systems" }} />
      <MoreRail category="GRAPHIC SYSTEMS" items={railItems} idBase="graphic-more" dark />
    </section>
  );
}

export default function Home() {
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

  return (
    <main>
      {showFixedNav && <FixedNavigation active={activeSection} inverted={invertNavigation} />}
      <section className={styles.hero} id="home" aria-labelledby="portfolio-title">
        <div className={styles.heroTopline}><span>VALENTINA MASSÓ</span><span>GRAPHIC DESIGN</span></div>
        <motion.h1 className={styles.heroTitle} id="portfolio-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>PORTFOLIO</motion.h1>
        <HeroNavigation />
        <div className={styles.heroFooter}><span>25 // 26</span><span>[ SELECTED WORK ]</span></div>
        <ContactTicker />
      </section>

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <motion.h2 className={styles.aboutTitle} id="about-title" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}><span>THE</span><span>DESIGNER___</span></motion.h2>
        <div className={styles.aboutGrid}>
          <div className={styles.portrait} aria-label="Espacio reservado para el retrato de Valentina"><Image src="/assets/portrait.png" fill sizes="(max-width: 700px) 100vw, 28vw" alt="" /></div>
          <div className={styles.bio}>
            <div><h3>_VALENTINA MASSO_</h3><p>I&apos;m a Graphic Design Student based in Argentina. Driven by authenticity, I explore attractive ways to communicate, mainly in Branding, Social Media, and UX/UI design. I aim to create visual pieces that spark a direct identification with the audience.</p></div>
            <div><h3>CONTACT INFO</h3><a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><div className={styles.socialLinks}><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a></div></div>
          </div>
          <div className={styles.skills}>
            <div><h3>TECHNICAL SKILLS</h3><ul className={styles.toolList} aria-label="Herramientas de diseño">{tools.map((tool) => <li key={tool.name} title={tool.name}><Image src={tool.image} width={56} height={56} alt={tool.name} /></li>)}</ul></div>
            <div><h3>LANGUAGES</h3><p>Spanish - Native<br />English - Advanced</p></div>
          </div>
        </div>
      </section>

      <SocialMediaSection />
      <UxUiSection />
      <BrandingSection />
      <GraphicSystemsSection />

      <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
        <p>[ LET&apos;S WORK TOGETHER ]</p>
        <h2 id="contact-title">LET&apos;S MAKE<br />SOMETHING<br />MEMORABLE.</h2>
        <div className={styles.contactLinks}><a href="mailto:vm.valentinamasso@gmail.com">VM.VALENTINAMASSO@GMAIL.COM</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">@VALMA.GRAPHIC</a></div>
      </section>
    </main>
  );
}
