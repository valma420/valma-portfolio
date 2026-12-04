"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { disciplineNames } from "@/lib/projects/catalogue";
import type { Language, ProjectCategory } from "@/lib/projects/types";
import s from "./mobile-navigation.module.css";

const languageHintKey = "valma-mobile-language-hint-seen";
let showedLanguageHint = false;

export function MobileNavigation({ language, onLanguageChange, homePage }: { language: Language; onLanguageChange: () => void; homePage: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [atTop, setAtTop] = useState(true);
  const [showHint, setShowHint] = useState(false);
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
  useEffect(() => {
    if (!homePage || !window.matchMedia("(max-width: 600px)").matches) return;
    const timer = window.setTimeout(() => {
      if (showedLanguageHint || window.scrollY >= 60) return;
      try {
        if (window.localStorage.getItem(languageHintKey)) return;
        window.localStorage.setItem(languageHintKey, "1");
      } catch {
        // The in-memory flag still prevents repeats during this visit.
      }
      showedLanguageHint = true;
      if (!menu.current?.open) setShowHint(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [homePage]);
  const dismissHint = () => {
    const hadFocus = document.activeElement instanceof HTMLElement && document.activeElement.closest("[data-language-hint]");
    setShowHint(false);
    if (hadFocus) menu.current?.querySelector("summary")?.focus();
  };
  return <header className={s.bar} data-home={homePage && atTop}>
    <Link href="/#home" className={s.logo} onClick={close} aria-label={es ? "Volver al inicio" : "Back to top"}><Image src="/assets/mobile/valma.svg" width={110} height={27} alt="VALMA" priority /></Link>
    <details className={s.menu} ref={menu} onToggle={event => { if (event.currentTarget.open) setShowHint(false); }}>
      <summary aria-label={es ? "Abrir menú de navegación" : "Open navigation menu"}><Image src="/assets/mobile/menu.svg" width={18} height={12} alt="" /></summary>
      <nav className={s.panel} aria-label={es ? "Navegación mobile" : "Mobile navigation"}>
        {(Object.keys(disciplineNames) as ProjectCategory[]).map(category => <Link className={s.discipline} key={category} href={`/trabajos/${category}`} onClick={close}>{disciplineNames[category][language]}</Link>)}
        <Link href="/#about" onClick={close}>The Designer</Link>
        <Link href="/contacto" onClick={close}>{es ? "Contacto" : "Contact"}</Link>
        <button type="button" onClick={() => { onLanguageChange(); close(); }} aria-label={es ? "Cambiar el idioma a inglés" : "Switch language to Spanish"}>{es ? "English" : "Español"}</button>
      </nav>
    </details>
    {showHint && atTop && homePage && <aside className={s.languageHint} data-language-hint>
      <p role="status">{es ? "Cambiá el idioma en el menú." : "Switch languages in the menu."}</p>
      <button type="button" onClick={dismissHint} aria-label={es ? "Cerrar aviso de idioma" : "Dismiss language hint"}><span aria-hidden="true">×</span></button>
    </aside>}
  </header>;
}
