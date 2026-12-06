"use client";

import { DiagonalArrow } from "./diagonal-arrow";
import Image from "next/image";
import { motion } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type {
  BrandingProject,
  GraphicSystemsProject,
  Language,
  PortfolioProject,
  PrototypeScreen,
  ProjectCategory,
  SocialMediaProject,
  UxUiProject,
} from "@/lib/projects/types";
import { projectPeriod } from "@/lib/projects/catalogue";
import styles from "../../app/page.module.css";

const categories = [
  { category: "social-media", en: "Social Media", es: "Redes Sociales", href: "#social-media" },
  { category: "ux-ui", en: "UX/UI", es: "UX/UI", href: "#ux-ui" },
  { category: "branding", en: "Branding", es: "Identidad", href: "#branding" },
  { category: "graphic-systems", en: "Graphic Systems", es: "Sistemas Gráficos", href: "#graphic-systems" },
] satisfies Array<{ category: ProjectCategory; en: string; es: string; href: string }>;

const tools = [
  { name: "Adobe Illustrator", image: "/assets/illustrator.png" },
  { name: "Adobe Photoshop", image: "/assets/photoshop.png" },
  { name: "Adobe InDesign", image: "/assets/indesign.png" },
  { name: "Adobe After Effects", image: "/assets/after-effects.png" },
  { name: "Figma", image: "/assets/figma.png" },
  { name: "CapCut", image: "/assets/capcut.png" },
  { name: "Canva", image: "/assets/canva.png" },
];

type ActiveSection = "work" | "about" | "contact";

type SelectProject = (category: ProjectCategory, slug: string) => void;

const LanguageContext = createContext<{ language: Language; toggleLanguage: () => void; availableCategories: ProjectCategory[] }>({ language: "en", toggleLanguage: () => undefined, availableCategories: [] });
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
  const { language, availableCategories } = useLanguage();
  const isSpanish = language === "es";

  return (
    <details className={`${styles.workMenu} ${hero ? styles.heroWorkMenu : ""}`}>
      <summary className={`${styles.navLink} ${hero ? styles.heroNavLink : ""} ${active ? styles.active : ""}`}>
        {isSpanish ? "PROYECTOS" : "WORK"} <span aria-hidden="true">▾</span>
      </summary>
      <div className={styles.categoryMenu}>
        {categories.filter((category) => availableCategories.includes(category.category)).map((category) => <a href={category.href} key={category.href}>{isSpanish ? category.es : category.en}</a>)}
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

function ProjectHeadline({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));
}

function ProjectDetails({ details }: { details: Array<{ label: string; value: string }> }) {
  if (details.length === 0) return null;

  return (
    <dl>
      {details.map((detail) => (
        <div key={detail.label}>
          <dt>{detail.label}</dt>
          <dd>{detail.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function MoreRail({ category, projects, dark = false, onSelect }: { category: string; projects: PortfolioProject[]; dark?: boolean; onSelect: SelectProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  if (projects.length === 0) return null;

  return (
    <div className={`${styles.moreProjects} ${dark ? styles.moreProjectsDark : ""}`}>
      <div className={styles.moreHeading}><span>{isSpanish ? "MÁS EN" : "MORE IN"} {category}</span></div>
      <div className={styles.projectRail}>
        {projects.map((project) => {
          const copy = project.translations[language];
          const itemTitle = copy.railTitle ?? copy.title;

          return (
            <button
              className={`${styles.railCard} ${styles[`rail${project.rail.size[0].toUpperCase()}${project.rail.size.slice(1)}`]}`}
              id={`project-${project.slug}`}
              key={project.slug}
              type="button"
              onClick={() => onSelect(project.category, project.slug)}
              aria-label={`${isSpanish ? "Mostrar" : "Show"} ${itemTitle}`}
            >
              <span className={`${styles.railVisual} ${project.rail.artwork ? styles[`railArtwork${project.rail.artwork[0].toUpperCase()}${project.rail.artwork.slice(1)}`] : ""}`}>
                {project.rail.cover ? <Image src={project.rail.cover} fill sizes="(max-width: 700px) 80vw, 520px" quality={90} unoptimized={project.category === "branding" && project.media.gallery.some(item => item.src === project.rail.cover && item.unoptimized)} alt={copy.coverAlt ?? ""} /> : <strong>{itemTitle}</strong>}
              </span>
              <h3>{itemTitle}</h3>
              <p>{category} / {projectPeriod(project)}</p>
            </button>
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

function StoryPhone({ project }: { project: SocialMediaProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [storyIndex, setStoryIndex] = useState(0);
  const stories = project.media.stories;
  const copy = project.translations[language];

  useEffect(() => {
    const timer = window.setInterval(() => setStoryIndex((current) => (current + 1) % stories.length), 3600);
    return () => window.clearInterval(timer);
  }, [stories.length]);

  const move = (direction: number) => setStoryIndex((current) => (current + direction + stories.length) % stories.length);

  return (
    <div className={styles.storyColumn}>
      <div className={styles.storyPhone}>
        <div className={styles.phoneNotch} />
        <Image key={stories[storyIndex]} src={stories[storyIndex]} fill sizes="280px" alt={copy.storyAlts?.[storyIndex] ?? `${isSpanish ? "Historia" : "Story"} ${storyIndex + 1}`} />
        <div className={styles.storyProgress}>{stories.map((_, index) => <i className={index === storyIndex ? styles.storyProgressActive : ""} key={index} />)}</div>
      </div>
      <div className={styles.carouselControls}>
        <button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Historia anterior" : "Previous story"}>←</button>
        <button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Historia siguiente" : "Next story"}>→</button>
      </div>
    </div>
  );
}

function SocialFeed({ project, onOpen }: { project: SocialMediaProject; onOpen: (images: string[], index: number, label: string) => void }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const feed = project.media.feed.map(post => typeof post === "string" ? post : post.slides[0]);
  const copy = project.translations[language];
  const openPost = (index: number) => {
    const post = project.media.feed[index];
    onOpen(typeof post === "string" ? [post] : post.slides, 0, `${project.client} — ${isSpanish ? "PIEZA" : "PIECE"} ${String(index + 1).padStart(2, "0")}`);
  };

  return (
    <div className={styles.feedViewport} aria-label={`${isSpanish ? "Feed animado de" : "Animated feed by"} ${project.client}`}>
      <div className={styles.feedTrack}>
        {[0, 1].map((sequence) => (
          <div className={styles.feedSequence} aria-hidden={sequence === 1} key={sequence}>
            {feed.map((src, index) => <button className={styles.feedPost} type="button" tabIndex={sequence === 1 ? -1 : 0} onClick={() => openPost(index)} aria-label={`${isSpanish ? "Ampliar posteo" : "Open post"} ${index + 1} ${isSpanish ? "de" : "by"} ${project.client}`} key={`${sequence}-${src}`}><Image src={src} fill sizes="(max-width: 700px) 31vw, 230px" alt={sequence === 0 ? copy.feedAlts?.[index] ?? "" : ""} /><span aria-hidden="true"><DiagonalArrow /></span></button>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialMediaSection({ project, projects, onSelect }: { project: SocialMediaProject; projects: SocialMediaProject[]; onSelect: SelectProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; label: string } | null>(null);
  const copy = project.translations[language];
  const otherProjects = projects.filter((candidate) => candidate.slug !== project.slug);

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.socialSection}`} id="social-media" aria-labelledby="social-title">
      <ProjectHeader first={isSpanish ? "REDES" : "SOCIAL"} second={isSpanish ? "SOCIALES" : "MEDIA"} id="social-title" contents={isSpanish ? "PUBLICACIONES · HISTORIAS · CARRUSELES · REELS" : "FEEDS · STORIES · CAROUSELS · REELS"} />
      <div className={styles.socialProject} id="social-title-project" data-project={project.slug}>
        <div className={styles.caseCopy}>
          <span className={styles.projectNumber}>{project.client} / {projectPeriod(project)}</span>
          <h3><ProjectHeadline lines={copy.headline} /></h3>
          <p>{copy.summary}</p>
          <ProjectDetails details={copy.details} />
        </div>
        <div className={styles.socialShowcase}>
          <div className={styles.feedColumn}><SocialFeed project={project} onOpen={(images, index, label) => setLightbox({ images, index, label })} /></div>
          <StoryPhone project={project} />
        </div>
      </div>
      <MoreRail category={isSpanish ? "REDES SOCIALES" : "SOCIAL MEDIA"} projects={otherProjects} onSelect={onSelect} dark />
      {lightbox && <MediaLightbox key={`${lightbox.label}-${lightbox.index}`} images={lightbox.images} initialIndex={lightbox.index} label={lightbox.label} onClose={() => setLightbox(null)} />}
    </section>
  );
}

function PrototypeDevice({ project, screen, compact, onNext }: { project: UxUiProject; screen: PrototypeScreen; compact?: boolean; onNext: () => void }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <div className={`${styles.productDevice} ${compact ? styles.productPhone : styles.productDesktop}`}>
      <div className={styles.deviceChrome}><i /><i /><i /><span>{project.media.appDomain}</span></div>
      <div className={styles.prototypeScreen}>
        <header><strong>{project.media.appName}</strong><nav>{isSpanish ? "TIENDA   GRANJAS   CUENTA" : "SHOP   FARMS   ACCOUNT"}</nav></header>
        <div className={styles.prototypeContent}>
          <div className={styles.prototypeImage}><i /></div>
          <div className={styles.prototypeCopy}><span>{screen.eyebrow}</span><h4>{screen.title}</h4><p>{screen.copy}</p><button type="button" onClick={onNext}>{screen.action} →</button></div>
        </div>
      </div>
    </div>
  );
}

function ProductPrototype({ project }: { project: UxUiProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [step, setStep] = useState(0);
  const screens = project.translations[language].screens ?? [];
  const screen = screens[step];

  const move = (direction: number) => setStep((current) => (current + direction + screens.length) % screens.length);

  return (
    <div className={styles.prototypeArea}>
      <div className={styles.prototypeHeading}>
        {project.externalUrl ? <a className={styles.fullProjectLink} href={project.externalUrl} target="_blank" rel="noreferrer">{isSpanish ? "VER PROYECTO COMPLETO" : "VIEW FULL PROJECT"} <DiagonalArrow /></a> : null}
      </div>
      <div className={styles.devicePair}>
        <div className={styles.desktopComputer}><PrototypeDevice project={project} screen={screen} onNext={() => move(1)} /></div>
        <PrototypeDevice project={project} screen={screen} compact onNext={() => move(1)} />
      </div>
      <div className={styles.prototypeNavigation}>
        <button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Pantalla anterior" : "Previous screen"}>←</button>
        <div>{screens.map((_, index) => <button className={index === step ? styles.prototypeDotActive : ""} type="button" onClick={() => setStep(index)} aria-label={`${isSpanish ? "Ir al paso" : "Go to step"} ${index + 1}`} key={index} />)}</div>
        <button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Pantalla siguiente" : "Next screen"}>→</button>
      </div>
    </div>
  );
}

function UxUiSection({ project, projects, onSelect }: { project: UxUiProject; projects: UxUiProject[]; onSelect: SelectProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const copy = project.translations[language];
  const otherProjects = projects.filter((candidate) => candidate.slug !== project.slug);

  return (
    <section className={`${styles.projectSection} ${styles.uxSection}`} id="ux-ui" aria-labelledby="ux-title">
      <ProjectHeader first="UX / UI" second={isSpanish ? "DISEÑO" : "DESIGN"} id="ux-title" contents={isSpanish ? "APPS MÓVILES · WEBS RESPONSIVAS · FLUJOS DE PRODUCTO" : "MOBILE APPS · RESPONSIVE WEBS · PRODUCT FLOWS"} />
      <article className={styles.uxProject} id="ux-title-project" data-project={project.slug}>
        <div className={styles.uxIntro}>
          <div><span>{project.client} / {projectPeriod(project)}</span><h3><ProjectHeadline lines={copy.headline} /></h3></div>
          <div><p>{copy.summary}</p><ProjectDetails details={copy.details} /></div>
        </div>
        <ProductPrototype project={project} />
      </article>
      <MoreRail category="UX / UI" projects={otherProjects} onSelect={onSelect} />
    </section>
  );
}

function BrandingSection({ project, projects, onSelect }: { project: BrandingProject; projects: BrandingProject[]; onSelect: SelectProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const copy = project.translations[language];
  const galleryAlts = copy.galleryAlts ?? [];
  const otherProjects = projects.filter((candidate) => candidate.slug !== project.slug);

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.brandSection}`} id="branding" aria-labelledby="brand-title">
      <ProjectHeader first={isSpanish ? "IDENTIDAD" : "BRAND"} second={isSpanish ? "DE MARCA" : "IDENTITY"} id="brand-title" contents={isSpanish ? "IDENTIDADES · MANUALES · APLICACIONES · PACKAGING" : "IDENTITIES · GUIDELINES · APPLICATIONS · PACKAGING"} />
      <article className={styles.brandProject} id="brand-title-project" data-project={project.slug}>
        <div className={styles.brandCopy}>
          <span>{project.client} / {projectPeriod(project)}</span>
          <h3><ProjectHeadline lines={copy.headline} /></h3>
          <p>{copy.summary}</p>
          <ProjectDetails details={copy.details} />
        </div>
        <div className={styles.brandMosaicViewport} aria-label={`${isSpanish ? "Piezas de la identidad visual de" : "Visual identity pieces by"} ${project.client}`}>
          <div className={styles.brandMosaic}>
            {project.media.gallery.map((slide, index) => <button className={`${styles.brandTile} ${slide.fit === "contain" ? styles.brandTileContain : ""}`} type="button" onClick={() => setLightboxIndex(index)} aria-label={`${isSpanish ? "Ampliar" : "Open"} ${galleryAlts[index]}`} key={slide.src}><Image src={slide.src} fill sizes="(max-width: 700px) 88vw, 760px" alt={galleryAlts[index] ?? ""} /><span aria-hidden="true"><DiagonalArrow /></span></button>)}
          </div>
        </div>
      </article>
      <MoreRail category={isSpanish ? "IDENTIDAD DE MARCA" : "BRAND IDENTITY"} projects={otherProjects} onSelect={onSelect} dark />
      {lightboxIndex !== null && <MediaLightbox images={project.media.gallery.map((slide) => slide.src)} initialIndex={lightboxIndex} label={`${project.client} — ${isSpanish ? "IDENTIDAD DE MARCA" : "BRAND IDENTITY"}`} onClose={() => setLightboxIndex(null)} />}
    </section>
  );
}

function GraphicCarousel({ project }: { project: GraphicSystemsProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const [slide, setSlide] = useState(0);
  const pieces = project.media.pieces;
  const copy = project.translations[language];
  const current = pieces[slide];
  const currentCopy = copy.pieces?.[slide];
  const variantClass = current.variant ? styles[`graphic${current.variant[0].toUpperCase()}${current.variant.slice(1)}`] : "";
  const move = (direction: number) => setSlide((value) => (value + direction + pieces.length) % pieces.length);

  return (
    <div className={styles.graphicViewer}>
      <div className={styles.graphicViewerTop}><span>{currentCopy?.meta}</span></div>
      <div className={`${styles.graphicPiece} ${variantClass}`}>
        {current.src ? <Image src={current.src} fill sizes="(max-width: 700px) 100vw, 70vw" alt={`${currentCopy?.title ?? project.client} — ${currentCopy?.meta ?? ""}`} /> : <><span>{currentCopy?.title}</span><strong>{current.variant === "mulholland" ? <>MUL<br />HOLL<br />AND.</> : currentCopy?.title}</strong><i>VALMA / {isSpanish ? "SISTEMA GRÁFICO" : "GRAPHIC SYSTEM"}</i></>}
      </div>
      <div className={styles.graphicControls}><button type="button" onClick={() => move(-1)} aria-label={isSpanish ? "Pieza anterior" : "Previous piece"}>←</button><button type="button" onClick={() => move(1)} aria-label={isSpanish ? "Pieza siguiente" : "Next piece"}>→</button></div>
    </div>
  );
}

function GraphicSystemsSection({ project, projects, onSelect }: { project: GraphicSystemsProject; projects: GraphicSystemsProject[]; onSelect: SelectProject }) {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const copy = project.translations[language];
  const otherProjects = projects.filter((candidate) => candidate.slug !== project.slug);

  return (
    <section className={`${styles.projectSection} ${styles.darkSection} ${styles.graphicSection}`} id="graphic-systems" aria-labelledby="graphic-title">
      <ProjectHeader first={isSpanish ? "SISTEMAS" : "GRAPHIC"} second={isSpanish ? "GRÁFICOS" : "SYSTEMS"} id="graphic-title" contents={isSpanish ? "AFICHES · EDITORIAL · SISTEMAS VISUALES" : "POSTERS · EDITORIAL · VISUAL SYSTEMS"} />
      <article className={styles.graphicProject} id="graphic-title-project" data-project={project.slug}>
        <div className={styles.graphicCopy}>
          <span>{project.client} / {projectPeriod(project)}</span>
          <h3><ProjectHeadline lines={copy.headline} /></h3>
          <p>{copy.summary}</p>
          <ProjectDetails details={copy.details} />
        </div>
        <GraphicCarousel project={project} />
      </article>
      <MoreRail category={isSpanish ? "SISTEMAS GRÁFICOS" : "GRAPHIC SYSTEMS"} projects={otherProjects} onSelect={onSelect} dark />
    </section>
  );
}

const categoryProjectAnchors: Record<ProjectCategory, string> = {
  "social-media": "social-title-project",
  "ux-ui": "ux-title-project",
  branding: "brand-title-project",
  "graphic-systems": "graphic-title-project",
};

function preferredProject<T extends PortfolioProject>(projects: T[]) {
  return projects.find((project) => project.featured) ?? projects[0];
}

export function PortfolioLanding({ projects }: { projects: PortfolioProject[] }) {
  const availableCategories = categories.map((item) => item.category).filter((category) => projects.some((project) => project.category === category));
  const socialProjects = projects.filter((project): project is SocialMediaProject => project.layout === "feed-and-stories");
  const uxProjects = projects.filter((project): project is UxUiProject => project.layout === "responsive-prototype");
  const brandingProjects = projects.filter((project): project is BrandingProject => project.layout === "brand-mosaic");
  const graphicProjects = projects.filter((project): project is GraphicSystemsProject => project.layout === "graphic-carousel");
  const [language, setLanguage] = useState<Language>("en");
  const [showFixedNav, setShowFixedNav] = useState(false);
  const [activeSection, setActiveSection] = useState<ActiveSection>("about");
  const [invertNavigation, setInvertNavigation] = useState(false);
  const [activeProjectSlugs, setActiveProjectSlugs] = useState<Record<ProjectCategory, string>>(() => ({
    "social-media": preferredProject(socialProjects)?.slug ?? "",
    "ux-ui": preferredProject(uxProjects)?.slug ?? "",
    branding: preferredProject(brandingProjects)?.slug ?? "",
    "graphic-systems": preferredProject(graphicProjects)?.slug ?? "",
  }));

  const socialProject = socialProjects.find((project) => project.slug === activeProjectSlugs["social-media"]) ?? socialProjects[0];
  const uxProject = uxProjects.find((project) => project.slug === activeProjectSlugs["ux-ui"]) ?? uxProjects[0];
  const brandingProject = brandingProjects.find((project) => project.slug === activeProjectSlugs.branding) ?? brandingProjects[0];
  const graphicProject = graphicProjects.find((project) => project.slug === activeProjectSlugs["graphic-systems"]) ?? graphicProjects[0];

  const selectProject: SelectProject = (category, slug) => {
    setActiveProjectSlugs((current) => ({ ...current, [category]: slug }));
    window.history.replaceState(null, "", `#project-${slug}`);
    window.setTimeout(() => document.getElementById(categoryProjectAnchors[category])?.scrollIntoView({ block: "start" }), 0);
  };

  useEffect(() => {
    const activateProjectFromHash = () => {
      const slug = window.location.hash.startsWith("#project-") ? window.location.hash.slice("#project-".length) : "";
      if (!slug) return;
      const project = projects.find((candidate) => candidate.slug === slug);
      if (!project) return;
      setActiveProjectSlugs((current) => ({ ...current, [project.category]: project.slug }));
      window.setTimeout(() => document.getElementById(categoryProjectAnchors[project.category])?.scrollIntoView({ block: "start" }), 0);
    };

    const initialHashTimer = window.setTimeout(activateProjectFromHash, 0);
    window.addEventListener("hashchange", activateProjectFromHash);

    return () => {
      window.clearTimeout(initialHashTimer);
      window.removeEventListener("hashchange", activateProjectFromHash);
    };
  }, [projects]);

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
    <LanguageContext.Provider value={{ language, availableCategories, toggleLanguage: () => setLanguage((current) => current === "en" ? "es" : "en") }}>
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

      {socialProject ? <SocialMediaSection key={socialProject.slug} project={socialProject} projects={socialProjects} onSelect={selectProject} /> : null}
      {uxProject ? <UxUiSection key={uxProject.slug} project={uxProject} projects={uxProjects} onSelect={selectProject} /> : null}
      {brandingProject ? <BrandingSection key={brandingProject.slug} project={brandingProject} projects={brandingProjects} onSelect={selectProject} /> : null}
      {graphicProject ? <GraphicSystemsSection key={graphicProject.slug} project={graphicProject} projects={graphicProjects} onSelect={selectProject} /> : null}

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
            <a className={styles.contactCta} href="mailto:vm.valentinamasso@gmail.com?subject=Nuevo%20proyecto%20para%20VALMA">{isSpanish ? "HABLEMOS" : "LET’S TALK"}<span aria-hidden="true"><DiagonalArrow /></span></a>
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
