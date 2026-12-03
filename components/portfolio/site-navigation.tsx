"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Language } from "@/lib/projects/types";
import { disciplineNames } from "@/lib/projects/catalogue";
import type { ProjectCategory } from "@/lib/projects/types";
import original from "../../app/page.module.css";
import styles from "./records.module.css";
import { MobileNavigation } from "./mobile-navigation";

export function SiteNavigation({ language, onLanguageChange, categoryPage = false, contactPage = false }: { language: Language; onLanguageChange: () => void; categoryPage?: boolean; contactPage?: boolean }) {
  const [active, setActive] = useState(contactPage ? "contact" : "work");
  const menu = useRef<HTMLDetailsElement>(null);
  const es = language === "es";
  const base = categoryPage ? "/" : "";

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(["categories", "featured"].includes(entry.target.id) ? "work" : entry.target.id);
    }, { rootMargin: "-12% 0px -55% 0px" });
    for (const id of ["home", "categories", "featured", "about", "contact"]) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    const closeMenu = (event: PointerEvent) => { if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false; };
    document.addEventListener("pointerdown", closeMenu);
    return () => { observer.disconnect(); document.removeEventListener("pointerdown", closeMenu); };
  }, []);

  return <><MobileNavigation language={language} onLanguageChange={onLanguageChange} homePage={!categoryPage && !contactPage} /><header className={`${original.fixedNavigation} ${original.fixedNavigationInverted} ${styles.restoredNavigation}`}>
    <div className={`${original.fixedNavigationGroup} ${styles.navGroup}`}>
      <Link className={`${original.fixedHome} ${styles.navHome}`} href={`${base}#home`} aria-label={es ? "Volver al inicio" : "Back to top"}><Image src="/assets/star.png" width={29} height={33} alt="" /></Link>
      <nav className={`${original.navigation} ${styles.navPill}`} aria-label={es ? "Navegación principal" : "Main navigation"}>
        <details className={original.workMenu} ref={menu}>
          <summary className={`${original.navLink} ${styles.navItem} ${active === "work" ? original.active : ""}`}>{es ? "PROYECTOS" : "WORK"} <span aria-hidden="true">▾</span></summary>
          <div className={original.categoryMenu}>
            <Link href={`${base}#categories`} onClick={() => { if (menu.current) menu.current.open = false; }}>{es ? "Todas las disciplinas" : "All disciplines"}</Link>
            {(Object.keys(disciplineNames) as ProjectCategory[]).map(slug => <Link href={`/trabajos/${slug}`} key={slug} onClick={() => { if (menu.current) menu.current.open = false; }}>{disciplineNames[slug][language]}</Link>)}
          </div>
        </details>
        <Link className={`${original.navLink} ${styles.navItem} ${active === "about" ? original.active : ""}`} href={`${base}#about`}>{es ? "SOBRE MÍ" : "ABOUT"}</Link>
        <Link className={`${original.navLink} ${styles.navItem} ${contactPage ? original.active : ""}`} href="/contacto" aria-current={contactPage ? "page" : undefined}>{es ? "CONTACTO" : "CONTACT"}</Link>
        <button className={`${original.navLink} ${original.languageToggle} ${styles.navItem} ${styles.navLanguage}`} type="button" onClick={onLanguageChange} aria-label={es ? "Cambiar el idioma a inglés" : "Switch language to Spanish"}>{es ? "EN" : "ES"}</button>
      </nav>
    </div>
  </header></>;
}
