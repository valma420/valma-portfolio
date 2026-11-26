import Image from "next/image";
import styles from "./records.module.css";

export function UniverseHero() {
  return <section className={styles.universeHero} aria-label="VALMA">
    <div className={styles.universeViewport}><div className={styles.universeScene}>
      <p className={styles.universeWelcome}>Welcome to my little universe</p>
      <h1 className={styles.universeLogo}><Image src="/assets/home/logo.png" fill sizes="(max-width: 600px) 82vw, 45vw" alt="VALMA" priority /></h1>
      <div className={styles.universeDice} aria-hidden="true"><Image src="/assets/home/dice.png" fill sizes="(max-width: 600px) 18vw, 11vw" alt="" priority /></div>
      <div className={styles.universeCursor} aria-hidden="true"><Image src="/assets/home/cursor.png" fill sizes="(max-width: 600px) 9vw, 6vw" alt="" /></div>
      <div className={styles.universeChrome} aria-hidden="true"><Image src="/assets/home/chrome-strip.png" fill sizes="(max-width: 600px) 24vw, 12vw" alt="" priority /></div>
      <div className={styles.universeLighter} aria-hidden="true"><Image src="/assets/home/lighter.png" fill sizes="(max-width: 600px) 30vw, 18vw" alt="" priority /></div>
      <div className={styles.universeBall} aria-hidden="true"><Image src="/assets/home/eight-ball.png" fill sizes="(max-width: 600px) 34vw, 27vw" alt="" priority /></div>
      <div className={styles.universeStars} aria-hidden="true"><Image src="/assets/home/stars.png" fill sizes="(max-width: 600px) 30vw, 18vw" alt="" priority /></div>
    </div></div>
  </section>;
}
