"use client";

import Image from "next/image";
import { motion } from "motion/react";
import styles from "./page.module.css";

const categories = ["Social Media", "UX/UI", "Branding", "Graphic Systems"];

const tools = [
  { name: "Adobe Illustrator", image: "/assets/illustrator.png" },
  { name: "Adobe Photoshop", image: "/assets/photoshop.png" },
  { name: "Adobe InDesign", image: "/assets/indesign.png" },
  { name: "Adobe After Effects", image: "/assets/after-effects.png" },
  { name: "Figma", image: "/assets/figma.png" },
  { name: "CapCut", image: "/assets/capcut.png" },
  { name: "Canva", image: "/assets/canva.png" },
];

type NavigationProps = {
  active?: "work" | "about";
  hero?: boolean;
};

function WorkMenu({ active, hero }: { active: boolean; hero?: boolean }) {
  return (
    <details className={styles.workMenu}>
      <summary className={`${styles.navLink} ${active ? styles.active : ""} ${hero ? styles.heroLink : ""}`}>
        WORK <span aria-hidden="true">▾</span>
      </summary>
      <div className={styles.categoryMenu}>
        {categories.map((category) => (
          <a href="#work" key={category}>{category}</a>
        ))}
      </div>
    </details>
  );
}

function Navigation({ active, hero }: NavigationProps) {
  return (
    <nav className={`${styles.navigation} ${hero ? styles.heroNavigation : ""}`} aria-label="Navegación principal">
      {hero && (
        <Image className={styles.logo} src="/assets/valma-logo.png" width={110} height={27} alt="VALMA" priority />
      )}
      <WorkMenu active={active === "work"} hero={hero} />
      <a className={`${styles.navLink} ${active === "about" ? styles.active : ""} ${hero ? styles.heroLink : ""}`} href="#about">
        ABOUT
      </a>
      <a className={`${styles.navLink} ${hero ? styles.heroLink : ""}`} href="#contact">
        CONTACT
      </a>
    </nav>
  );
}

function StarButton() {
  return (
    <a className={styles.starButton} href="#home" aria-label="Volver al inicio">
      <Image src="/assets/star.png" width={29} height={33} alt="" />
    </a>
  );
}

function ContactTicker() {
  const item = (
    <>
      <a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">@VALMA.GRAPHIC</a>
      <Image src="/assets/star.png" width={16} height={17} alt="" />
      <a href="mailto:vm.valentinamasso@gmail.com">VM.VALENTINAMASSO@GMAIL.COM</a>
      <Image src="/assets/star.png" width={16} height={17} alt="" />
    </>
  );

  return (
    <div className={styles.ticker} id="contact" aria-label="Datos de contacto">
      <div className={styles.tickerTrack}>
        <div className={styles.tickerGroup}>{item}{item}{item}</div>
        <div className={styles.tickerGroup} aria-hidden="true">{item}{item}{item}</div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className={styles.hero} id="home" aria-labelledby="portfolio-title">
        <div className={styles.heroTopline}>
          <span>VALENTINA MASSÓ</span>
          <span>GRAPHIC DESIGN</span>
        </div>

        <motion.h1
          className={styles.heroTitle}
          id="portfolio-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          PORTFOLIO
        </motion.h1>

        <Navigation hero />

        <div className={styles.heroFooter}>
          <span>25 // 26</span>
          <span>[ SELECTED WORK ]</span>
        </div>
      </section>

      <ContactTicker />

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={styles.sectionNav}>
          <StarButton />
          <Navigation active="about" />
        </div>

        <motion.h2
          className={styles.aboutTitle}
          id="about-title"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
        >
          <span>THE</span>
          <span>DESIGNER___</span>
        </motion.h2>

        <div className={styles.aboutGrid}>
          <div className={styles.portrait} aria-label="Espacio reservado para el retrato de Valentina">
            <Image src="/assets/portrait.png" fill sizes="(max-width: 700px) 100vw, 271px" alt="" />
          </div>

          <div className={styles.bio}>
            <div>
              <h3>_VALENTINA MASSO_</h3>
              <p>
                I&apos;m a Graphic Design Student based in Argentina. Driven by authenticity, I explore attractive ways to communicate,
                mainly in Branding, Social Media, and UX/UI design. I aim to create visual pieces that spark a direct identification with the audience.
              </p>
            </div>

            <div>
              <h3>CONTACT INFO</h3>
              <a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a>
              <div className={styles.socialLinks}>
                <a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a>
                <a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </div>
          </div>

          <div className={styles.skills}>
            <div>
              <h3>TECHNICAL SKILLS</h3>
              <ul className={styles.toolList} aria-label="Herramientas de diseño">
                {tools.map((tool) => (
                  <li key={tool.name} title={tool.name}>
                    <Image src={tool.image} width={51} height={51} alt={tool.name} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>LANGUAGES</h3>
              <p>Spanish - Native<br />English - Advanced</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.work} id="work" aria-labelledby="work-title">
        <div className={styles.sectionNav}>
          <StarButton />
          <Navigation active="work" />
        </div>
        <h2 className={styles.srOnly} id="work-title">Selected work</h2>
        <div className={styles.categoryGuide} aria-label="Categorías de proyectos">
          {categories.map((category) => <span key={category}>{category}</span>)}
        </div>
      </section>
    </main>
  );
}
