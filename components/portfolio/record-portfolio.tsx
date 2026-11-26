"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { PortfolioProject, ProjectCategory } from "@/lib/projects/types";
import { ProjectCase, ProjectCover } from "./project-case";
import styles from "./records.module.css";

export const categoryNames: Record<ProjectCategory, string> = {
  "social-media": "Social Media", branding: "Branding", "ux-ui": "UX/UI", "graphic-systems": "Gráfica",
};

export function Arrow({ back = false }: { back?: boolean }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" style={back ? { transform: "rotate(180deg)" } : undefined}><path d="M24 9v29M13 27l11 11 11-11" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export function RecordPortfolio({ projects }: { projects: PortfolioProject[] }) {
  const featured = projects.filter((project) => project.featured);
  const records = featured.length ? featured : projects;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [phase, setPhase] = useState<"idle" | "loading" | "case">("idle");
  const [openProject, setOpenProject] = useState<PortfolioProject | null>(null);
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const returnFocus = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const project = records[index];
  const visibleProjects = filter === "all" ? projects : projects.filter((item) => item.category === filter);

  function openCase(item: PortfolioProject, animateRecord = false) {
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (animateRecord && !reduceMotion) setPhase("loading");
    else { setOpenProject(item); setPhase("case"); }
  }

  function closeCase() {
    setOpenProject(null);
    setPhase("idle");
    returnFocus.current?.focus({ preventScroll: true });
  }

  function move(direction: number) {
    if (phase !== "idle") return;
    setDirection(direction);
    setIndex((current) => (current + direction + records.length) % records.length);
  }

  return (
    <main className={styles.page} id="home">
      <div className={styles.firstScreen}>
      <header className={styles.header}>
        <a href="#home" aria-label="VALMA, inicio"><Image src="/assets/valma-logo2.png" alt="VALMA" width={160} height={40} priority /></a>
        <nav aria-label="Navegación principal"><a href="#categories">Proyectos</a><a href="#about">Sobre mí</a><a href="#contact">Contacto</a></nav>
      </header>

      {project && <section className={styles.featured} aria-labelledby="featured-title" aria-roledescription="carrusel de proyectos" aria-busy={phase === "loading"} onKeyDown={(event) => { if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); move(event.key === "ArrowDown" ? 1 : -1); } }}>
        <h1 id="featured-title">Proyectos destacados</h1>
        <div className={styles.sceneViewport}>
        <div className={styles.scene}>
          <div className={styles.sleeveStack} aria-hidden="true">
            {[2, 1].map((offset) => records.length > offset && <div className={styles.backSleeve} key={offset}><ProjectCover project={records[(index + offset) % records.length]} /></div>)}
          </div>
          <Image className={styles.turntable} src="/assets/records/turntable-original.png" alt="Bandeja de vinilos" width={4096} height={4096} sizes="(max-width: 600px) 96vw, (min-width: 1600px) 880px, 55vw" quality={90} priority />
          <motion.button
            className={styles.record}
            type="button"
            aria-label={`Poner el disco de ${project.client} y ver el caso`}
            disabled={phase !== "idle"}
            onClick={() => openCase(project, true)}
            initial={false}
            animate={phase === "idle" ? { left: "var(--record-left)", top: "var(--record-top)", width: "var(--record-width)", rotate: 0, opacity: 1 } : { left: "var(--loaded-left)", top: "var(--loaded-top)", width: "var(--loaded-width)", rotate: 40, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : .85, ease: [.4, 0, .2, 1], opacity: { delay: .7, duration: .15 } }}
            onAnimationComplete={() => { if (phase === "loading") { setOpenProject(project); setPhase("case"); } }}
          >
            <Image src="/assets/records/vinyl-original.png" alt="" fill sizes="(max-width: 700px) 50vw, (min-width: 1600px) 512px, 32vw" quality={90} priority />
            <span className={styles.recordLabel}>{project.client}</span>
          </motion.button>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.button key={project.slug} custom={direction} variants={{ enter: (value: number) => ({ y: reduceMotion ? 0 : value * 55, opacity: 0 }), selected: { y: 0, opacity: 1 }, leave: (value: number) => ({ y: reduceMotion ? 0 : -value * 55, opacity: 0 }) }} className={styles.frontSleeve} type="button" onClick={() => openCase(project, true)} disabled={phase !== "idle"} aria-label={`Ver el caso completo de ${project.client}`} initial="enter" animate="selected" exit="leave" transition={{ duration: reduceMotion ? 0 : .25 }}>
              <ProjectCover project={project} priority />
            </motion.button>
          </AnimatePresence>
          <p className={styles.hint}>{phase === "loading" ? "Poniendo el disco…" : "Tocá una tapa o el disco para entrar"}</p>
          <div className={styles.selectedInfo} aria-live="polite" aria-atomic="true"><h2>{project.client}</h2><p>{categoryNames[project.category]} / {project.year}</p><p className={styles.summary}>{project.translations.es.summary}</p></div>
          {records.length > 1 && <div className={styles.recordControls}><span>{index + 1} / {records.length}</span><button type="button" onClick={() => move(-1)} disabled={phase !== "idle"} aria-label="Proyecto destacado anterior"><Arrow back /></button><button type="button" onClick={() => move(1)} disabled={phase !== "idle"} aria-label="Proyecto destacado siguiente"><Arrow /></button></div>}
        </div>
        </div>
      </section>}
      </div>

      <section className={styles.categoryAccess} id="categories" aria-labelledby="categories-title">
        <h2 id="categories-title">My work</h2>
        <div className={styles.wristbands}>
          {(["social-media", "branding", "ux-ui", "graphic-systems"] as ProjectCategory[]).map((category, i) => <Link className={`${styles.wristband} ${i % 2 ? styles.wristbandWine : styles.wristbandSky}`} href={`/trabajos/${category}`} key={category} aria-label={`Ver todos los proyectos de ${categoryNames[category]}`}>
            <span className={styles.wristbandClosure} aria-hidden="true" />
            <span className={styles.wristbandBody}><span className={styles.wristbandGlobe} aria-hidden="true" /><span className={styles.wristbandTitle}>{categoryNames[category]}</span><span className={styles.wristbandGlobe} aria-hidden="true" /></span>
            <span className={styles.wristbandTab} aria-hidden="true">{[0, 1, 2].map(n => <svg viewBox="0 0 26 16" key={n}><path d="M3 8h19M17 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth=".8" /></svg>)}</span>
          </Link>)}
        </div>
      </section>

      <section className={styles.catalogue} id="work" aria-labelledby="work-title">
        <div className={styles.sectionHeading}><h2 id="work-title">Todos los proyectos</h2><div className={styles.filters} aria-label="Filtrar por disciplina"><button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Todos</button>{(Object.keys(categoryNames) as ProjectCategory[]).filter((category) => projects.some((item) => item.category === category)).map((category) => <button type="button" aria-pressed={filter === category} onClick={() => setFilter(category)} key={category}>{categoryNames[category]}</button>)}</div></div>
        <div className={styles.projectGrid}>{visibleProjects.map((item) => <button className={styles.projectTile} type="button" key={item.slug} onClick={() => openCase(item)} aria-label={`Ver el proyecto ${item.client}`}><div className={styles.tileCover}><ProjectCover project={item} /></div><span>{item.client}</span><small>{categoryNames[item.category]} / {item.year}</small></button>)}</div>
      </section>

      <section className={styles.about} id="about" aria-labelledby="about-title"><h2 id="about-title">Valentina Massó</h2><div><p>Soy estudiante de Diseño Gráfico en Argentina. Creo identidades y piezas digitales que comunican con claridad y personalidad. Mi trabajo se enfoca en branding, redes sociales y diseño UX/UI, buscando soluciones visuales auténticas que conecten de forma directa con cada audiencia.</p><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a></div></section>
      <footer className={styles.footer} id="contact"><p>¿Tenés una idea en mente?</p><a className={styles.email} href="mailto:vm.valentinamasso@gmail.com">Hablemos.</a><div><a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a><span>Buenos Aires, Argentina</span></div></footer>
      {openProject && <ProjectCase key={openProject.slug} project={openProject} onClose={closeCase} />}
    </main>
  );
}
