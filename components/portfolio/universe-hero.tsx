import Image from "next/image";
import type { CSSProperties } from "react";
import type { Language } from "@/lib/projects/types";
import s from "./universe-motion.module.css";

// Cropped stars follow the revised Figma composition (1330 × 611.431).
const stars = [
  [230.9, 482.13, 63.729, 76.66, 0],
  [927.31, 212.43, 63.729, 76.66, 0],
  [1081, 289, 63.729, 76.66, 0],
  [601, 382, 63.729, 76.66, 0],
  [1205, 120, 74.229, 86.992, 4.32, 68.239, 82.084],
  [984.81, 80.62, 87.27, 94.604, 21.36, 63.729, 76.66],
  [-5.81, 156.48, 99.359, 96.204, 54.93, 63.729, 76.66],
  [101, 382, 97.35, 99.635, -37.82, 63.729, 76.66],
  [1145.09, 470.64, 97.348, 99.634, 37.82, 63.729, 76.66],
];

const mobileStars = [
  [11, 405, 21.77, 26.18, 0, 22.1, 26],
  [106, 467, 21.77, 26.18, 0, 22.1, 26],
  [263, 348, 23.44, 28.19, 0, 23.8, 28],
  [323, 428, 25.12, 30.21, 0, 25.5, 30],
  [321, 255, 25.36, 29.71, 4.32, 23.4, 28.6],
  [291, 232, 29.8, 32.32, 21.36, 22.1, 26],
  [280, 265, 29.8, 32.32, 21.36, 22.1, 26],
  [-9, 255, 39.16, 37.92, 54.93, 25.5, 30],
  [37, 328, 38.37, 39.27, -37.82, 25.5, 30],
  [310, 460, 38.37, 39.27, 37.82, 25.5, 30],
];

function CoverStars({ mobile = false }: { mobile?: boolean }) {
  const [width, height] = mobile ? [349.545, 526] : [1330, 611.431];
  return (mobile ? mobileStars : stars).map(([x, y, w, h, angle, iw, ih]) => {
    const style = {
      "--star-left": `${x / width * 100}%`, "--star-top": `${y / height * 100}%`,
      "--star-width": `${w / width * 100}%`, "--star-height": `${h / height * 100}%`,
      "--star-angle": `${angle}deg`, "--crop-width": `${(iw ?? w) / w * 100}%`,
      "--crop-height": `${(ih ?? h) / h * 100}%`,
    } as CSSProperties;
    return <span key={x} className={s.star} style={style}><span className={s.starRotate}><span className={s.starCrop}>
      <Image src={mobile ? "/assets/home/mobile-star.png" : "/assets/home/stars.png"} width={mobile ? 128 : 736} height={mobile ? 128 : 736} alt="" unoptimized />
    </span></span></span>;
  });
}

export function UniverseHero({ language = "en" }: { language?: Language }) {
  const es = language === "es";
  return <section className={s.hero} aria-labelledby="universe-title">
    <div className={s.viewport}><div className={s.scene}>
      <div className={s.metadata}><p>Valentina Massó</p><p>{es ? "Diseñadora gráfica" : "Graphic designer"}</p><p>25 // 26</p><p>{es ? "[ Trabajos seleccionados ]" : "[ Selected work ]"}</p></div>
      <h1 className={s.srOnly} id="universe-title" lang="en">Welcome to my portfolio</h1>
      <div className={`${s.artwork} ${s.desktopArtwork}`} aria-hidden="true">
        <div className={s.headline}><span>Welcome</span><span>to my</span><span>portfolio</span></div>
        <span className={s.emblemDisc}><Image src="/assets/home/cover-disc-revised.svg" width={141} height={141} alt="" priority /></span>
        <span className={s.emblemStar}><Image src="/assets/home/cover-star.png" width={353} height={399} alt="" unoptimized /></span>
        <CoverStars />
      </div>
      <div className={`${s.artwork} ${s.mobileArtwork}`} aria-hidden="true">
        <div className={s.headline}><span>Welcome to</span><span>My</span><span>Port</span><span>folio</span></div>
        <span className={s.emblemDisc}><Image src="/assets/home/mobile-disc.png" width={153} height={153} alt="" unoptimized /></span>
        <span className={s.emblemStar}><Image src="/assets/home/mobile-emblem.png" width={64} height={72} alt="" unoptimized /></span>
        <CoverStars mobile />
      </div>
    </div></div>
  </section>;
}
