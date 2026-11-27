"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, type RefObject } from "react";
import type { Language } from "@/lib/projects/types";
import styles from "./records.module.css";
import s from "./universe-motion.module.css";

type ObjectKind = "dice" | "cursor" | "chrome" | "lighter" | "ball" | "stars";
const objects: Array<{ kind: ObjectKind; asset: string; position: string; size: string; es: string; en: string }> = [
  { kind: "dice", asset: "dice", position: "universeDice", size: "(max-width: 600px) 18vw, 11vw", es: "Dados: arrastrar", en: "Dice: drag" },
  { kind: "cursor", asset: "cursor", position: "universeCursor", size: "(max-width: 600px) 9vw, 6vw", es: "Cursor: arrastrar", en: "Cursor: drag" },
  { kind: "chrome", asset: "chrome-strip", position: "universeChrome", size: "(max-width: 600px) 24vw, 12vw", es: "Metal: arrastrar", en: "Metal: drag" },
  { kind: "lighter", asset: "lighter", position: "universeLighter", size: "(max-width: 600px) 30vw, 18vw", es: "Encendedor: arrastrar", en: "Lighter: drag" },
  { kind: "ball", asset: "eight-ball", position: "universeBall", size: "(max-width: 600px) 34vw, 27vw", es: "Bola 8: arrastrar", en: "Eight ball: drag" },
  { kind: "stars", asset: "stars", position: "universeStars", size: "(max-width: 600px) 30vw, 18vw", es: "Estrellas: arrastrar", en: "Stars: drag" },
];

function HeroObject({ object, language, bounds }: { object: typeof objects[number]; language: Language; bounds: RefObject<HTMLDivElement | null> }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const label = language === "es" ? object.es : object.en;
  return <div className={`${styles[object.position]} ${s.objectPosition}`}>
    <motion.button className={s.object} type="button" aria-label={label} aria-describedby="universe-help" data-object={object.kind}
      drag dragConstraints={bounds} dragMomentum={false} dragElastic={0} style={{ x, y }}
      whileHover={reduced ? undefined : { scale: 1.025, rotate: -2 }} whileDrag={{ cursor: "grabbing", scale: reduced ? 1 : 1.025 }}
      transition={{ duration: reduced ? 0 : .22, ease: "easeOut" }}
      onKeyDown={event => {
        if (event.key === "Home" || event.key === "Escape") { event.preventDefault(); x.set(0); y.set(0); return; }
        const steps: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
        const step = steps[event.key];
        if (!step || !bounds.current) return;
        event.preventDefault();
        const frame = bounds.current.getBoundingClientRect();
        const item = event.currentTarget.getBoundingClientRect();
        x.set(x.get() + Math.max(frame.left - item.left, Math.min(step[0], frame.right - item.right)));
        y.set(y.get() + Math.max(frame.top - item.top, Math.min(step[1], frame.bottom - item.bottom)));
      }}>
      {object.kind === "lighter" ? <>
        <Image className={s.lighterBody} src="/assets/home/lighter.png" fill sizes={object.size} alt="" priority />
        <span className={s.lighterLid}><Image src="/assets/home/lighter.png" fill sizes={object.size} alt="" /></span>
      </> : <Image src={`/assets/home/${object.asset}.png`} fill sizes={object.size} alt="" priority={object.kind !== "cursor"} />}
    </motion.button>
  </div>;
}

export function UniverseHero({ language = "es" }: { language?: Language }) {
  const bounds = useRef<HTMLDivElement>(null);
  return <section className={styles.universeHero} aria-label="VALMA">
    <p id="universe-help" className={s.visuallyHidden}>{language === "es" ? "Arrastrá los objetos para moverlos. Con teclado, usá las flechas y la tecla Inicio para devolverlos a su lugar." : "Drag the objects to move them. With a keyboard, use the arrow keys and Home to reset their position."}</p>
    <div className={styles.universeViewport}><div className={styles.universeScene} ref={bounds}>
      <p className={styles.universeWelcome}>Welcome to my little universe</p>
      <h1 className={styles.universeLogo}><Image src="/assets/home/logo.png" fill sizes="(max-width: 600px) 82vw, 45vw" alt="VALMA" priority /></h1>
      {objects.map(object => <HeroObject object={object} language={language} bounds={bounds} key={object.kind} />)}
    </div></div>
  </section>;
}
