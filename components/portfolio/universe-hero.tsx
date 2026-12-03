"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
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

const mobileObjects: Record<string, [number, number, number, number]> = {
  emblem: [88, 341, 70.56, 71.47], ball: [4.5, 364, 225.025, 225.025], metal: [64, 278, 57.52, 42.76],
  lighter: [294, 341, 79, 79], cursor: [135, 281, 27.2, 27.2], dice: [175, 280, 26.68, 37.36],
  "star-1": [11, 405, 21.77, 26.18], "star-2": [263, 348, 23.44, 28.19], "star-3": [323, 428, 25.12, 30.21],
  "star-4": [321, 255, 25.36, 29.71], "star-5": [291, 232, 29.8, 32.32], "star-6": [-9, 255, 39.16, 37.92],
  "star-7": [37, 328, 38.37, 39.27], "star-8": [310, 460, 38.37, 39.27], "mobile-star": [280, 265, 29.8, 32.32],
};

function HeroObject({ object, language }: { object: HeroDecoration; language: Language }) {
  const reduced = useReducedMotion();
  const label = language === "es" ? object.es : object.en;
  const position: CSSProperties = { left: `${object.x / 1440 * 100}%`, top: `${object.y / 662 * 100}%`, width: `${object.width / 1440 * 100}%`, height: `${object.height / 662 * 100}%` };
  const mobile = mobileObjects[object.id];
  if (mobile) Object.assign(position, { "--mobile-left": `${mobile[0] / 349.545 * 100}%`, "--mobile-top": `${mobile[1] / 526 * 100}%`, "--mobile-width": `${mobile[2] / 349.545 * 100}%`, "--mobile-height": `${mobile[3] / 526 * 100}%` });
  const imageFrame: CSSProperties = { width: `${(object.innerWidth ?? object.width) / object.width * 100}%`, height: `${(object.innerHeight ?? object.height) / object.height * 100}%`, transform: `rotate(${object.angle ?? 0}deg)${object.flip ? " scaleY(-1)" : ""}` };
  const hover = { rotate: reduced ? 0 : object.angle && object.angle < 0 ? -2 : 2 };
  return <div className={`${s.objectPosition} ${object.background ? s.backgroundObject : ""} ${object.id === "mobile-star" ? s.mobileOnly : ""}`} data-decoration={object.id} style={position}>
    <motion.div className={s.object} role="img" aria-label={label} data-object={object.id} draggable={false}
      initial="rest" animate="rest" whileHover="hover">
      <motion.span className={s.hoverSurface} variants={{ rest: { rotate: 0 }, hover }} transition={{ type: "spring", stiffness: 230, damping: 23, mass: .7 }}>
        {object.id === "emblem" ? <>
          <Image draggable={false} className={s.emblemDisc} src="/assets/home/cover-disc.svg" width={153} height={153} alt="" priority />
          <span className={s.emblemStar}><Image draggable={false} src="/assets/home/cover-star.png" fill sizes="10vw" alt="" priority /></span>
        </> : <span className={`${s.imageFrame} ${object.crop ? s.starCrop : ""}`} style={imageFrame}>
          {object.crop ? <Image draggable={false} className={s.croppedStarImage} src="/assets/home/stars.png" width={736} height={736} sizes="(max-width: 600px) 20vw, 260px" alt="" /> : <Image draggable={false} src={`/assets/home/${object.asset}`} fill sizes={`${Math.ceil(object.width / 1440 * 100)}vw`} alt="" priority={!object.background && object.id !== "cursor"} />}
        </span>}
      </motion.span>
    </motion.div>
  </div>;
}

export function UniverseHero({ language = "en" }: { language?: Language }) {
  const es = language === "es";
  return <section className={s.hero} aria-labelledby="universe-title">
    <div className={s.viewport}><div className={s.scene}>
      <div className={s.metadata}><p>Valentina Massó</p><p>{es ? "Diseñadora gráfica" : "Graphic designer"}</p><p>25 // 26</p><p>{es ? "[ Trabajos seleccionados ]" : "[ Selected work ]"}</p></div>
      <div className={s.artwork}>
        {decorations.filter(object => object.background).map(object => <HeroObject object={object} language={language} key={object.id} />)}
        <h1 className={s.headline} id="universe-title" lang="en" aria-label="Welcome to my portfolio"><span className={s.desktopTitle} aria-hidden="true"><span>Welcome</span>{" "}<span>to my</span>{" "}<span>portfolio</span></span><span className={s.mobileTitle} aria-hidden="true"><span>Welcome to</span><span>My</span><span>Port</span><span>folio</span></span></h1>
        {decorations.filter(object => !object.background).map(object => <HeroObject object={object} language={language} key={object.id} />)}
        <HeroObject object={{ ...decorations.find(object => object.id === "star-5")!, id: "mobile-star" }} language={language} />
      </div>
    </div></div>
  </section>;
}
