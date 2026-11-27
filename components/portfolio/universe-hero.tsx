"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Language } from "@/lib/projects/types";
import styles from "./records.module.css";
import s from "./universe-motion.module.css";

type ObjectKind = "dice" | "cursor" | "chrome" | "lighter" | "ball" | "stars";
const objects: Array<{ kind: ObjectKind; asset: string; position: string; size: string; es: string; en: string }> = [
  { kind: "dice", asset: "dice", position: "universeDice", size: "(max-width: 600px) 18vw, 11vw", es: "Dados: hacer rodar", en: "Dice: roll" },
  { kind: "cursor", asset: "cursor", position: "universeCursor", size: "(max-width: 600px) 9vw, 6vw", es: "Cursor: mover", en: "Cursor: move" },
  { kind: "chrome", asset: "chrome-strip", position: "universeChrome", size: "(max-width: 600px) 24vw, 12vw", es: "Metal: inclinar", en: "Metal: tilt" },
  { kind: "lighter", asset: "lighter", position: "universeLighter", size: "(max-width: 600px) 30vw, 18vw", es: "Encendedor: abrir y prender", en: "Lighter: open and light" },
  { kind: "ball", asset: "eight-ball", position: "universeBall", size: "(max-width: 600px) 34vw, 27vw", es: "Bola 8: girar", en: "Eight ball: spin" },
  { kind: "stars", asset: "stars", position: "universeStars", size: "(max-width: 600px) 30vw, 18vw", es: "Estrellas: hacer brillar", en: "Stars: sparkle" },
];

function HeroObject({ object, language }: { object: typeof objects[number]; language: Language }) {
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const reduced = useReducedMotion();
  const active = hover || focused || tapped;
  const animate = !active || reduced ? { rotate: 0, rotateX: 0, rotateY: 0, x: 0, y: 0, scale: 1 } : object.kind === "ball" ? { rotate: [0, 360] } : object.kind === "dice" ? { rotate: [0, -10, 8, 0], rotateX: [0, 18, 0], rotateY: [0, -20, 0], y: [0, -12, 0] } : object.kind === "chrome" ? { rotateY: [0, -18, 18, 0], y: [0, -5, 0] } : object.kind === "stars" ? { rotate: [0, 8, -5, 0], scale: [1, 1.1, 1.03, 1] } : object.kind === "cursor" ? { x: [0, 10, 0], y: [0, -12, 0], rotate: [0, -20, 0] } : { rotate: 0 };
  const label = language === "es" ? object.es : object.en;
  return <div className={`${styles[object.position]} ${s.objectPosition}`}>
    <motion.button className={s.object} type="button" aria-label={label} aria-pressed={active} data-object={object.kind} data-active={active}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHover(true); }} onPointerLeave={() => setHover(false)}
      onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setFocused(true); }} onBlur={() => { setFocused(false); setTapped(false); }}
      onClick={event => { if (event.detail === 0) setFocused(value => !value); else if (window.matchMedia("(hover: none)").matches) setTapped(value => !value); }}
      animate={animate} transition={active && !reduced ? { duration: object.kind === "ball" ? 2.4 : 1.6, repeat: Infinity, ease: object.kind === "ball" ? "linear" : "easeInOut" } : { duration: reduced ? 0 : .35 }}>
      {object.kind === "lighter" ? <>
        <Image className={s.lighterBody} src="/assets/home/lighter.png" fill sizes={object.size} alt="" priority />
        <motion.span className={s.lighterLid} initial={{ rotate: 123 }} animate={{ rotate: active ? 0 : 123 }} transition={{ duration: reduced ? 0 : .5, ease: [.22, 1, .36, 1] }}><Image src="/assets/home/lighter.png" fill sizes={object.size} alt="" /></motion.span>
        <span className={s.flame} aria-hidden="true"><span /></span>
      </> : <Image src={`/assets/home/${object.asset}.png`} fill sizes={object.size} alt="" priority={object.kind !== "cursor"} />}
    </motion.button>
  </div>;
}

export function UniverseHero({ language = "es" }: { language?: Language }) {
  return <section className={styles.universeHero} aria-label="VALMA">
    <div className={styles.universeViewport}><div className={styles.universeScene}>
      <p className={styles.universeWelcome}>Welcome to my little universe</p>
      <h1 className={styles.universeLogo}><Image src="/assets/home/logo.png" fill sizes="(max-width: 600px) 82vw, 45vw" alt="VALMA" priority /></h1>
      {objects.map(object => <HeroObject object={object} language={language} key={object.kind} />)}
    </div></div>
  </section>;
}
