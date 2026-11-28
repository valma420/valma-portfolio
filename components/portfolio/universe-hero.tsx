"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, type CSSProperties, type RefObject } from "react";
import type { Language } from "@/lib/projects/types";
import s from "./universe-motion.module.css";

type HeroDecoration = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  asset?: string;
  angle?: number;
  innerWidth?: number;
  innerHeight?: number;
  flip?: boolean;
  crop?: boolean;
  background?: boolean;
  es: string;
  en: string;
};

// Coordinates and image crops follow the 1440 × 662 Figma composition.
const decorations: HeroDecoration[] = [
  { id: "cluster", x: 1181, y: 70, width: 259, height: 259, asset: "stars.png", background: true, es: "Estrellas", en: "Stars" },
  { id: "emblem", x: 738, y: 115, width: 153, height: 155, es: "Estrella VALMA", en: "VALMA star" },
  { id: "ball", x: 675, y: 313, width: 472.765, height: 472.765, innerWidth: 370.238, innerHeight: 370.238, angle: 19.54, asset: "eight-ball.png", es: "Bola 8", en: "Eight ball" },
  { id: "metal", x: 132, y: 337, width: 148.126, height: 110.137, innerWidth: 134.94, innerHeight: 88.187, angle: 9.93, asset: "chrome-strip.png", es: "Metal", en: "Metal" },
  { id: "lighter", x: 1010, y: 236, width: 275.566, height: 275.566, innerWidth: 229.86, innerHeight: 229.86, angle: -167.04, flip: true, asset: "lighter.png", es: "Encendedor", en: "Lighter" },
  { id: "cursor", x: 439, y: 177, width: 64, height: 64, asset: "cursor.png", es: "Cursor", en: "Cursor" },
  { id: "star-1", x: 250, y: 522, width: 69, height: 83, crop: true, es: "Estrella inferior izquierda", en: "Lower left star" },
  { id: "star-2", x: 1004, y: 230, width: 69, height: 83, crop: true, es: "Estrella central derecha", en: "Middle right star" },
  { id: "star-3", x: 1292, y: 340, width: 69, height: 83, crop: true, es: "Estrella derecha", en: "Right star" },
  { id: "star-4", x: 1223.76, y: 223.22, width: 80.368, height: 94.187, innerWidth: 73.882, innerHeight: 88.873, angle: 4.32, crop: true, es: "Estrella superior derecha", en: "Upper right star" },
  { id: "star-5", x: 1066.26, y: 87.29, width: 94.488, height: 102.428, innerWidth: 69, innerHeight: 83, angle: 21.36, crop: true, es: "Estrella de arriba", en: "Top star" },
  { id: "star-6", x: -6.29, y: 169.42, width: 107.577, height: 104.161, innerWidth: 69, innerHeight: 83, angle: 54.93, crop: true, es: "Estrella izquierda", en: "Left star" },
  { id: "star-7", x: 153.8, y: 467.56, width: 105.402, height: 107.875, innerWidth: 69, innerHeight: 83, angle: -37.82, crop: true, es: "Estrella lateral inferior", en: "Lower side star" },
  { id: "star-8", x: 1239.8, y: 509.56, width: 105.4, height: 107.875, innerWidth: 69, innerHeight: 83, angle: 37.82, crop: true, es: "Estrella inferior derecha", en: "Lower right star" },
  { id: "logo", x: 825, y: 348, width: 179, height: 44, asset: "cover-logo.svg", es: "Logo VALMA", en: "VALMA logo" },
  { id: "dice", x: 349, y: 263, width: 55, height: 77, asset: "dice.png", es: "Dados", en: "Dice" },
];

function HeroObject({ object, language, bounds }: { object: HeroDecoration; language: Language; bounds: RefObject<HTMLDivElement | null> }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const label = `${language === "es" ? object.es : object.en}: ${language === "es" ? "arrastrar" : "drag"}`;
  const position: CSSProperties = { left: `${object.x / 1440 * 100}%`, top: `${object.y / 662 * 100}%`, width: `${object.width / 1440 * 100}%`, height: `${object.height / 662 * 100}%` };
  const imageFrame: CSSProperties = { width: `${(object.innerWidth ?? object.width) / object.width * 100}%`, height: `${(object.innerHeight ?? object.height) / object.height * 100}%`, transform: `rotate(${object.angle ?? 0}deg)${object.flip ? " scaleY(-1)" : ""}` };
  const hover = reduced ? {} : { y: -4, rotate: object.angle && object.angle < 0 ? -2 : 2, scale: 1.025 };
  return <div className={`${s.objectPosition} ${object.background ? s.backgroundObject : ""}`} style={position}>
    <motion.button className={s.object} type="button" aria-label={label} aria-describedby="universe-help" data-object={object.id}
      drag dragConstraints={bounds} dragMomentum={false} dragElastic={0} style={{ x, y }}
      onMeasureDragConstraints={box => ({ left: Math.min(0, box.left), right: Math.max(0, box.right), top: Math.min(0, box.top), bottom: Math.max(0, box.bottom) })}
      initial="rest" animate="rest" whileHover="hover" whileFocus="hover" whileDrag={{ cursor: "grabbing" }}
      onKeyDown={event => {
        if (event.key === "Home" || event.key === "Escape") { event.preventDefault(); x.set(0); y.set(0); return; }
        const steps: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
        const step = steps[event.key];
        if (!step || !bounds.current) return;
        event.preventDefault();
        const frame = bounds.current.getBoundingClientRect();
        const item = event.currentTarget.getBoundingClientRect();
        x.set(x.get() + Math.max(Math.min(0, frame.left - item.left), Math.min(step[0], Math.max(0, frame.right - item.right))));
        y.set(y.get() + Math.max(Math.min(0, frame.top - item.top), Math.min(step[1], Math.max(0, frame.bottom - item.bottom))));
      }}>
      <motion.span className={s.hoverSurface} variants={{ rest: { x: 0, y: 0, rotate: 0, scale: 1 }, hover }} transition={{ type: "spring", stiffness: 230, damping: 23, mass: .7 }}>
        {object.id === "emblem" ? <>
          <Image className={s.emblemDisc} src="/assets/home/cover-disc.svg" width={153} height={153} alt="" priority />
          <span className={s.emblemStar}><Image src="/assets/home/cover-star.png" fill sizes="10vw" alt="" priority /></span>
        </> : <span className={`${s.imageFrame} ${object.crop ? s.starCrop : ""}`} style={imageFrame}>
          {object.crop ? <Image className={s.croppedStarImage} src="/assets/home/stars.png" width={736} height={736} sizes="(max-width: 600px) 20vw, 260px" alt="" /> : <Image src={`/assets/home/${object.asset}`} fill sizes={`${Math.ceil(object.width / 1440 * 100)}vw`} alt="" priority={!object.background && object.id !== "cursor"} />}
        </span>}
      </motion.span>
    </motion.button>
  </div>;
}

export function UniverseHero({ language = "es" }: { language?: Language }) {
  const bounds = useRef<HTMLDivElement>(null);
  return <section className={s.hero} aria-labelledby="universe-title">
    <p id="universe-help" className={s.visuallyHidden}>{language === "es" ? "Los objetos se mueven al pasar el cursor. También podés arrastrarlos o usar las flechas del teclado; Inicio devuelve cada objeto a su lugar." : "Objects move on hover. You can also drag them or use the arrow keys; Home resets each object."}</p>
    <div className={s.viewport}><div className={s.scene}>
      <div className={`${s.metadata} ${s.identity}`}><p>Valentina Massó</p><p>Graphic designer</p></div>
      <div className={`${s.metadata} ${s.selection}`}><p>25 // 26</p><p>[ Selected work ]</p></div>
      <div className={s.artwork} ref={bounds}>
        {decorations.filter(object => object.background).map(object => <HeroObject object={object} language={language} bounds={bounds} key={object.id} />)}
        <h1 className={s.headline} id="universe-title"><span>Welcome</span><span>to my</span><span>portfolio</span></h1>
        {decorations.filter(object => !object.background).map(object => <HeroObject object={object} language={language} bounds={bounds} key={object.id} />)}
      </div>
    </div></div>
  </section>;
}
