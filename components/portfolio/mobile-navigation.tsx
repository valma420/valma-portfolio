"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { disciplineNames } from "@/lib/projects/catalogue";
import type { Language, ProjectCategory } from "@/lib/projects/types";
import s from "./mobile-navigation.module.css";

export function MobileNavigation({ language, onLanguageChange, homePage }: { language: Language; onLanguageChange: () => void; homePage: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [atTop, setAtTop] = useState(true);
  const es = language === "es";
  const close = () => { if (menu.current) menu.current.open = false; };
  useEffect(() => {
    const scroll = () => setAtTop(window.scrollY < 60);
    const outside = (event: PointerEvent) => { if (menu.current && !menu.current.contains(event.target as Node)) close(); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && menu.current?.open) { close(); menu.current.querySelector("summary")?.focus(); } };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { window.removeEventListener("scroll", scroll); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  return <header className={s.bar} data-home={homePage && atTop}>
    <Link href="/#home" className={s.logo} onClick={close} aria-label={es ? "Volver al inicio" : "Back to top"}><Image src="/assets/mobile/valma.svg" width={110} height={27} alt="VALMA" priority /></Link>
    <details className={s.menu} ref={menu}>
      <summary aria-label={es ? "Abrir menú de navegación" : "Open navigation menu"}><Image src="/assets/mobile/menu.svg" width={18} height={12} alt="" /></summary>
      <nav className={s.panel} aria-label={es ? "Navegación mobile" : "Mobile navigation"}>
        <Link href="/#categories" onClick={close}>{es ? "Mi trabajo" : "My work"}</Link>
        {(Object.keys(disciplineNames) as ProjectCategory[]).map(category => <Link className={s.discipline} key={category} href={`/trabajos/${category}`} onClick={close}>{disciplineNames[category][language]}</Link>)}
        <Link href="/#about" onClick={close}>The Designer</Link>
        <Link href="/contacto" onClick={close}>{es ? "Contacto" : "Contact"}</Link>
        <button type="button" onClick={() => { onLanguageChange(); close(); }} aria-label={es ? "Cambiar el idioma a inglés" : "Switch language to Spanish"}>{es ? "English" : "Español"}</button>
      </nav>
    </details>
  </header>;
}
