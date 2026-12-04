"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { disciplineNames } from "@/lib/projects/catalogue";
import type { Language, ProjectCategory } from "@/lib/projects/types";
import s from "./site-navigation.module.css";

export function SiteNavigation({ language, onLanguageChange, categoryPage = false, contactPage = false }: { language: Language; onLanguageChange: () => void; categoryPage?: boolean; contactPage?: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const es = language === "es";
  const base = categoryPage ? "/" : "";
  const close = () => { if (menu.current) menu.current.open = false; };

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (menu.current && !menu.current.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        close();
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return <header className={s.bar} data-site-navigation>
    <div className={s.inner}>
      <Link className={s.logo} href={base + "#home"} onClick={close} aria-label={es ? "Volver al inicio" : "Back to top"}>
        <Image className={s.desktopLogo} src="/assets/navigation/valma-wordmark.svg" width={165} height={41} alt="VALMA" priority />
        <Image className={s.mobileLogo} src="/assets/navigation/valma-wordmark-mobile.svg" width={110} height={27} alt="VALMA" />
      </Link>
      <nav className={s.pill} aria-label={es ? "Navegación principal" : "Main navigation"}>
        <details className={s.work} ref={menu}>
          <summary className={s.control}>
            <span className={s.desktopLabel}>{es ? "PROYECTOS" : "WORK"} <span aria-hidden="true">▾</span></span>
            <span className={s.mobileLabel}><Image src="/assets/navigation/menu-mobile.svg" width={16} height={10} alt="" /><span className={s.srOnly}>{es ? "Abrir menú de navegación" : "Open navigation menu"}</span></span>
          </summary>
          <div className={s.menu}>
            <Link href={base + "#categories"} onClick={close}>{es ? "Todas las disciplinas" : "All disciplines"}</Link>
            {(Object.keys(disciplineNames) as ProjectCategory[]).map(slug => <Link href={`/trabajos/${slug}`} key={slug} onClick={close}>{disciplineNames[slug][language]}</Link>)}
            <Link className={s.mobileMenuLink} href={base + "#about"} onClick={close}>{es ? "Sobre mí" : "About"}</Link>
            <Link className={s.mobileMenuLink} href="/contacto" onClick={close} aria-current={contactPage ? "page" : undefined}>{es ? "Contacto" : "Contact"}</Link>
            <button type="button" onClick={() => { onLanguageChange(); close(); menu.current?.querySelector("summary")?.focus(); }} aria-label={es ? "Cambiar el idioma a inglés" : "Switch language to Spanish"}>{es ? "English" : "Español"}</button>
          </div>
        </details>
        <Link className={`${s.control} ${s.desktopLink}`} href={base + "#about"} onClick={close}>{es ? "SOBRE MÍ" : "ABOUT"}</Link>
        <Link className={`${s.control} ${s.desktopLink}`} href="/contacto" onClick={close} aria-current={contactPage ? "page" : undefined}>{es ? "CONTACTO" : "CONTACT"}</Link>
      </nav>
    </div>
  </header>;
}
