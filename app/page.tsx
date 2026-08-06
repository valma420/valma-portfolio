"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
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

type ActiveSection = "work" | "about" | "contact";

function WorkMenu({ active, hero = false }: { active: boolean; hero?: boolean }) {
  return (
    <details className={`${styles.workMenu} ${hero ? styles.heroWorkMenu : ""}`}>
      <summary className={`${styles.navLink} ${hero ? styles.heroNavLink : ""} ${active ? styles.active : ""}`}>
        WORK <span aria-hidden="true">▾</span>
      </summary>
      <div className={styles.categoryMenu}>
        {categories.map((category) => (
          <a href={category.href} key={category.href}>{category.label}</a>
        ))}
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
      <Image className={styles.heroLogo} src="/assets/valma-logo.png" width={110} height={27} alt="VALMA" priority />
      <span className={styles.heroNavSpacer} aria-hidden="true" />
      <WorkMenu active={false} hero />
      <a className={`${styles.navLink} ${styles.heroNavLink}`} href="#about">ABOUT</a>
      <a className={`${styles.navLink} ${styles.heroNavLink}`} href="#contact">CONTACT</a>
    </nav>
  );
}

function FixedNavigation({ active }: { active: ActiveSection }) {
  return (
    <motion.div className={styles.fixedNavigation} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
      <a className={styles.fixedHome} href="#home" aria-label="Volver al inicio">
        <Image src="/assets/star.png" width={29} height={33} alt="" />
      </a>
      <Navigation active={active} />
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

  return (
    <div className={styles.ticker} aria-label="Datos de contacto">
      <div className={styles.tickerTrack}>
        <div className={styles.tickerSequence}>{items}</div>
        <div className={styles.tickerSequence} aria-hidden="true">{items}</div>
      </div>
    </div>
  );
}

function ProjectHeader({ number, label, first, second, id }: { number: string; label: string; first: string; second: string; id: string }) {
  return (
    <header className={styles.projectHeader}>
      <div className={styles.projectEyebrow}><span>( {number} )</span><span>{label}</span></div>
      <h2 id={id}><span>{first}</span><span>{second}</span></h2>
    </header>
  );
}

function MoreRail({ category, featured, type, variant }: { category: string; featured: string; type: string; variant: "social" | "ux" | "brand" | "graphic" }) {
  const variantClass = {
    social: styles.socialRail,
    ux: styles.uxRail,
    brand: styles.brandRail,
    graphic: styles.graphicRail,
  }[variant];

  return (
    <div className={`${styles.moreProjects} ${variantClass}`}>
      <div className={styles.moreHeading}><span>MORE IN {category}</span><span>SCROLL →</span></div>
      <div className={styles.projectRail}>
        {[featured, "ADD PROJECT", "ADD PROJECT", "ADD PROJECT"].map((name, index) => (
          <article className={styles.railCard} key={`${category}-${index}`}>
            <div className={`${styles.railVisual} ${index % 2 ? styles.wineBlock : styles.blueBlock}`}>
              {index > 0 && <span>[ + ADD CASE ]</span>}
            </div>
            <h3>{String(index + 2).padStart(2, "0")} · {name}</h3>
            <p>{type} / {index === 0 ? "2025" : "20—"}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function SocialMediaSection() {
  const feedLabels = ["VICIO / 01", "NO / RULES", "MENU", "DROP 02", "VICIO", "HOT / NOW", "MADRID", "PROMO", "SEE YOU"];

  return (
    <section className={`${styles.projectSection} ${styles.socialSection}`} id="social-media" aria-labelledby="social-title">
      <ProjectHeader number="03" label="SOCIAL MEDIA" first="SOCIAL" second="MEDIA" id="social-title" />
      <div className={styles.socialCase}>
        <div className={styles.caseCopy}>
          <h3>— VICIO&nbsp; / &nbsp;2025</h3>
          <p className={styles.caseMeta}>@GANASDEVICIO · INSTAGRAM FEED SYSTEM</p>
          <p>A 9-post grid interpreting VICIO&apos;s no-bullshit aesthetic — a loud, high-contrast feed built as one coherent system.</p>
          <dl><div><dt>ROLE</dt><dd>Art direction · grid system · content design</dd></div><div><dt>OUTCOME</dt><dd>9-post grid · carousels · promo stories</dd></div></dl>
        </div>
        <div>
          <div className={styles.feedGrid}>{feedLabels.map((label, index) => <div key={label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong></div>)}</div>
          <div className={styles.visualCaption}><span>[ 9-POST GRID ]</span><span>STORIES · 9:16</span></div>
          <div className={styles.storyGrid}>{["BOLD", "FAST", "LOUD"].map(label => <div key={label}><span>{label}</span></div>)}</div>
        </div>
      </div>
      <MoreRail category="SOCIAL MEDIA" featured="VICIO — STORIES" type="SOCIAL" variant="social" />
    </section>
  );
}

function UxUiSection() {
  const steps = ["ONBOARDING", "BROWSE", "PRODUCT", "CART", "CHECKOUT"];
  return (
    <section className={`${styles.projectSection} ${styles.uxSection}`} id="ux-ui" aria-labelledby="ux-title">
      <ProjectHeader number="04" label="UX / UI DESIGN" first="UX / UI" second="DESIGN" id="ux-title" />
      <div className={styles.uxIntro}>
        <h3>— GREEN &amp; GO&nbsp; / &nbsp;2026</h3>
        <p>End-to-end UX/UI for an organic-delivery app connecting sustainable producers with urban consumers. Below: the core user flow, from onboarding to checkout.</p>
      </div>
      <div className={styles.phoneFlow}>
        {steps.map((step, index) => (
          <div className={styles.phoneStep} key={step}>
            <div className={styles.phoneMockup}><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
            <p>{String(index + 1).padStart(2, "0")} {step}</p>
          </div>
        ))}
      </div>
      <div className={styles.caseFacts}>
        <div><h3>CHALLENGE</h3><p>Connect two audiences in one flow while keeping the interface fresh, simple and trustworthy.</p></div>
        <div><h3>MY ROLE</h3><p>UX research · information architecture · wireframing · UI system.</p></div>
        <div><h3>OUTCOME</h3><p>A functional, simple journey built on a cohesive component system.</p></div>
      </div>
      <MoreRail category="UX / UI" featured="GREEN & GO — FLOWS" type="UX/UI" variant="ux" />
    </section>
  );
}

function BrandingSection() {
  return (
    <section className={`${styles.projectSection} ${styles.brandSection}`} id="branding" aria-labelledby="brand-title">
      <ProjectHeader number="05" label="BRAND IDENTITY" first="BRAND" second="IDENTITY" id="brand-title" />
      <div className={styles.brandIntro}><h3>— THE SLOW KALE (tsk)&nbsp; / &nbsp;2025</h3><p>IDENTITY &amp; PACKAGING SYSTEM · COLD-PRESSED JUICES FOR ATHLETES</p></div>
      <div className={styles.brandBoard}>
        <div className={styles.brandLogo}><strong>tsk_</strong><span>[ LOGO ]</span></div>
        <div className={styles.palettePanel}><div className={styles.swatches}>{["wine", "blue", "dark", "cream", "wineSoft"].map(color => <i className={styles[color]} key={color} />)}</div><span>[ COLOR SYSTEM ]</span></div>
        <div className={styles.typePanel}><strong>Aa</strong><span>[ TYPOGRAPHY ]</span></div>
        <div className={styles.bottlePanel}><span>[ PACKAGING · BOTTLE ]</span></div>
        <div className={styles.shotsPanel}><span>[ PACKAGING · SHOTS ]</span></div>
      </div>
      <div className={styles.caseFacts}>
        <div><h3>CHALLENGE</h3><p>Balance health, performance and a modern edge across a growing product line.</p></div>
        <div><h3>MY ROLE</h3><p>Brand identity · packaging · modular label system.</p></div>
        <div><h3>OUTCOME</h3><p>A cohesive visual narrative built on chromatic coding and minimalist type.</p></div>
      </div>
      <MoreRail category="BRAND IDENTITY" featured="THE SLOW KALE — APPS" type="BRAND" variant="brand" />
    </section>
  );
}

function GraphicSystemsSection() {
  return (
    <section className={`${styles.projectSection} ${styles.graphicSection}`} id="graphic-systems" aria-labelledby="graphic-title">
      <ProjectHeader number="06" label="GRAPHIC SYSTEMS" first="GRAPHIC" second="SYSTEMS" id="graphic-title" />
      <div className={styles.editorialProject}>
        <div className={styles.editorialCopy}><h3>01 / FILM POSTER</h3><p>MULHOLLAND DR. — a graphic deconstruction of the film, translating narrative into a fragmented sign system where visual rhetoric drives the composition.</p><span>EDITORIAL · POSTER · TYPOGRAPHY</span></div>
        <div className={styles.posterMockup}><strong>MULHOLLAND<br />DR.</strong><i>01 / FILM</i><span>[ FILM POSTER · 2:3 ]</span></div>
      </div>
      <div className={styles.tarotProject}>
        <div className={styles.editorialCopy}><h3>02 / ESOTERIC KIT</h3><p>A tarot-based visual identity — a modular grid and typographic language exploring the major arcana across a deck, reading manual and posters.</p></div>
        <div><div className={styles.tarotCards}>{["I", "II", "III", "IV"].map(value => <div key={value}><span>{value}</span></div>)}</div><span className={styles.tarotCaption}>[ TAROT DECK · MAJOR ARCANA ]</span></div>
      </div>
      <MoreRail category="GRAPHIC SYSTEMS" featured="ESOTERIC KIT — POSTERS" type="GRAPHIC" variant="graphic" />
    </section>
  );
}

export default function Home() {
  const [showFixedNav, setShowFixedNav] = useState(false);
  const [activeSection, setActiveSection] = useState<ActiveSection>("about");

  useEffect(() => {
    let animationFrame = 0;

    const updateNavigation = () => {
      animationFrame = 0;
      const hero = document.getElementById("home");
      const firstProject = document.getElementById("social-media");
      const contact = document.getElementById("contact");
      const marker = window.scrollY + window.innerHeight * 0.32;

      setShowFixedNav(window.scrollY >= (hero?.offsetHeight ?? window.innerHeight) - 80);

      if (contact && marker >= contact.offsetTop) {
        setActiveSection("contact");
      } else if (firstProject && marker >= firstProject.offsetTop) {
        setActiveSection("work");
      } else {
        setActiveSection("about");
      }
    };

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateNavigation);
    };

    updateNavigation();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <main>
      {showFixedNav && <FixedNavigation active={activeSection} />}
      <section className={styles.hero} id="home" aria-labelledby="portfolio-title">
        <div className={styles.heroTopline}><span>VALENTINA MASSÓ</span><span>GRAPHIC DESIGN</span></div>
        <motion.h1 className={styles.heroTitle} id="portfolio-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>PORTFOLIO</motion.h1>
        <HeroNavigation />
        <div className={styles.heroFooter}><span>25 // 26</span><span>[ SELECTED WORK ]</span></div>
      </section>

      <ContactTicker />

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <motion.h2 className={styles.aboutTitle} id="about-title" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}><span>THE</span><span>DESIGNER___</span></motion.h2>
        <div className={styles.aboutGrid}>
          <div className={styles.portrait} aria-label="Espacio reservado para el retrato de Valentina"><Image src="/assets/portrait.png" fill sizes="(max-width: 700px) 100vw, 28vw" alt="" /></div>
          <div className={styles.bio}>
            <div><h3>_VALENTINA MASSO_</h3><p>I&apos;m a Graphic Design Student based in Argentina. Driven by authenticity, I explore attractive ways to communicate, mainly in Branding, Social Media, and UX/UI design. I aim to create visual pieces that spark a direct identification with the audience.</p></div>
            <div><h3>CONTACT INFO</h3><a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><div className={styles.socialLinks}><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a></div></div>
          </div>
          <div className={styles.skills}>
            <div><h3>TECHNICAL SKILLS</h3><ul className={styles.toolList} aria-label="Herramientas de diseño">{tools.map(tool => <li key={tool.name} title={tool.name}><Image src={tool.image} width={56} height={56} alt={tool.name} /></li>)}</ul></div>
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
