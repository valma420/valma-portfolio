"use client";

import Image from "next/image";
import Link from "next/link";
import { rememberPortfolioPosition, scrollToHomeSection } from "./portfolio-return";
import { HomeLink } from "./home-link";
import { useCallback, useEffect, useRef, useState } from "react";
import { disciplineNames } from "@/lib/projects/catalogue";
import type { Language, ProjectCategory } from "@/lib/projects/types";
import s from "./mobile-navigation.module.css";

const languageHintDuration = 5_000;

export function MobileNavigation({ language, onLanguageChange, homePage }: { language: Language; onLanguageChange: () => void; homePage: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [atTop, setAtTop] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [homeEntry, setHomeEntry] = useState(0);
  const es = language === "es";
  const close = () => { if (menu.current) menu.current.open = false; };
  useEffect(() => {
    const scroll = () => {
      const isAtTop = window.scrollY < 60;
      setAtTop(isAtTop);
      if (!isAtTop) setShowHint(false);
    };
    const outside = (event: PointerEvent) => { if (menu.current && !menu.current.contains(event.target as Node)) close(); };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menu.current?.open) { close(); menu.current.querySelector("summary")?.focus(); }
      setShowHint(false);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { window.removeEventListener("scroll", scroll); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  const dismissHint = useCallback(() => {
    const hadFocus = document.activeElement instanceof HTMLElement && document.activeElement.closest("[data-language-hint]");
    setShowHint(false);
    if (hadFocus) menu.current?.querySelector("summary")?.focus();
  }, []);
  useEffect(() => {
    if (!homePage || !window.matchMedia("(max-width: 600px)").matches) return;
    if (!homeEntry && window.location.hash && window.location.hash !== "#home") return;
    let reveal: number | undefined;
    let hide: number | undefined;
    const startAtTop = () => {
      if (window.scrollY >= 60 || reveal !== undefined) return;
      window.removeEventListener("scroll", startAtTop);
      reveal = window.setTimeout(() => {
        if (window.scrollY >= 60 || menu.current?.open) return;
        setShowHint(true);
        hide = window.setTimeout(dismissHint, languageHintDuration);
      }, 250);
    };
    startAtTop();
    if (reveal === undefined && homeEntry) window.addEventListener("scroll", startAtTop, { passive: true });
    return () => {
      window.removeEventListener("scroll", startAtTop);
      window.clearTimeout(reveal);
      window.clearTimeout(hide);
    };
  }, [homePage, homeEntry, dismissHint]);
  return <header className={s.bar} data-home={homePage && atTop}>
    <HomeLink className={s.logo} language={language} onActivate={() => { close(); if (homePage) setHomeEntry(value => value + 1); }}>
      <Image src="/assets/mobile/valma.svg" width={110} height={27} alt="VALMA" priority />
    </HomeLink>
    <details className={s.menu} ref={menu} onToggle={event => { if (event.currentTarget.open) setShowHint(false); }}>
      <summary aria-label={es ? "Abrir menú de navegación" : "Open navigation menu"}><Image src="/assets/mobile/menu.svg" width={18} height={12} alt="" /></summary>
      <nav className={s.panel} aria-label={es ? "Navegación mobile" : "Mobile navigation"}>
        <div className={s.workGroup} role="group" aria-labelledby="mobile-work-heading">
          <p className={s.workHeading} id="mobile-work-heading">{es ? "Mis trabajos" : "My Work"}</p>
          {(Object.keys(disciplineNames) as ProjectCategory[]).map(category => <Link className={s.discipline} key={category} href={`/trabajos/${category}`} onNavigate={() => { if (homePage) rememberPortfolioPosition("/", window.scrollY); }} onClick={close}>{disciplineNames[category][language]}</Link>)}
        </div>
        <Link href="/#about" onNavigate={event => scrollToHomeSection(event, "about")} onClick={close}>The Designer</Link>
        <Link href="/contacto" onClick={close}>{es ? "Contacto" : "Contact"}</Link>
        <button type="button" onClick={() => { onLanguageChange(); close(); }} aria-label={es ? "Cambiar el idioma a inglés" : "Switch language to Spanish"}>{es ? "English" : "Español"}</button>
      </nav>
    </details>
    {showHint && atTop && homePage && <aside className={s.languageHint} data-language-hint>
      <p role="status">{es ? "Cambiá el idioma en el menú" : "Change language in menu"}</p>
      <button type="button" onClick={dismissHint} aria-label={es ? "Cerrar aviso de idioma" : "Dismiss language hint"}><span aria-hidden="true">×</span></button>
    </aside>}
  </header>;
}
