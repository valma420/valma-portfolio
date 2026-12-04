"use client";

import Image from "next/image";
import { animate, AnimatePresence, motion, useAnimationControls, useMotionTemplate, useMotionValue, useReducedMotion, type MotionStyle } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Language, PortfolioProject } from "@/lib/projects/types";
import { disciplineNames, projectPeriod } from "@/lib/projects/catalogue";
import { ProjectCover } from "./project-case";
import { RevealText } from "./scroll-reveal";
import styles from "./records.module.css";

type Phase = "ready" | "lifting" | "inserting" | "lowering" | "spinning" | "case" | "returning";
const rest = { left: "var(--record-rest-left)", top: "var(--record-rest-top)", width: "var(--record-rest-width)", opacity: 1 };
const preview = { left: "var(--record-left)", top: "var(--record-top)", width: "var(--record-width)", opacity: 1 };
const deck = { left: "var(--loaded-left)", top: "var(--loaded-top)", width: "var(--loaded-width)", opacity: 1 };

// Relative to the 192px vinyl in the 390px mobile composition.
const mobileRest = "translate3d(0%, 0%, 0) scale(1)";
const mobileLift = "translate3d(0%, -7.3%, 0) scale(1.035)";
const mobileDeck = "translate3d(-18.22917%, 203.64583%, 0) scale(1.1578125)";
const recordEase = [.4, 0, .2, 1] as const;

function MobileVinyl({ project, language }: { project: PortfolioProject; language: Language }) {
  return <>
    <Image src="/assets/records/vinyl-original.png" alt="" fill sizes="(max-width: 600px) 57vw, 1px" quality={90} />
    <span className={styles.mobileRecordLabel}><ProjectCover project={project} language={language} /></span>
    <span className={styles.mobileSpindle} />
  </>;
}

function Arrow({ up = false }: { up?: boolean }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" style={up ? { transform: "rotate(180deg)" } : undefined}><path d="M24 9v29M13 27l11 11 11-11" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export function FeaturedRecords({ records, language, caseOpen, onOpen }: { records: PortfolioProject[]; language: Language; caseOpen: boolean; onOpen: (project: PortfolioProject) => void }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [moving, setMoving] = useState(false);
  const [hover, setHover] = useState(false);
  const [phase, setPhase] = useState<Phase>("ready");
  const alive = useRef(true);
  const locked = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const mobileStage = useRef<HTMLDivElement>(null);
  const [playbackLayout, setPlaybackLayout] = useState<"mobile" | "desktop">("desktop");
  const mobileRecord = useMotionValue(mobileRest);
  const mobileRotation = useMotionValue(0);
  const mobileAngle = useMotionTemplate`${mobileRotation}deg`;
  const mobileArm = useAnimationControls();
  const record = useAnimationControls();
  const arm = useAnimationControls();
  const spin = useAnimationControls();
  const light = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const es = language === "es";
  const project = records[index];

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; record.stop(); arm.stop(); spin.stop(); light.stop(); mobileRecord.stop(); mobileRotation.stop(); mobileArm.stop(); };
  }, [record, arm, spin, light, mobileRecord, mobileRotation, mobileArm]);

  useEffect(() => {
    if (phase === "ready" && !moving) void record.start({ ...(hover ? preview : rest), transition: { duration: reduceMotion ? 0 : .38, ease: [.22, 1, .36, 1] } });
  }, [hover, phase, moving, record, reduceMotion]);

  useEffect(() => {
    if (phase !== "case" || caseOpen) return;
    async function returnRecord() {
      const mobile = playbackLayout === "mobile";
      const activeArm = mobile ? mobileArm : arm;
      setPhase("returning");
      setHover(false);
      if (!reduceMotion) await activeArm.start({ rotate: mobile ? -3 : -44, y: -5, scale: 1.02, transition: { duration: .25 } });
      if (!alive.current) return;
      light.set({ opacity: .15 });
      if (mobile) {
        mobileRotation.stop();
        if (!reduceMotion) {
          const recordTop = mobileTrigger.current?.getBoundingClientRect().top ?? 64;
          if (recordTop < 64) window.scrollBy({ top: recordTop - 64, behavior: "smooth" });
          const fullTurn = Math.ceil(mobileRotation.get() / 360) * 360;
          await Promise.all([
            animate(mobileRotation, fullTurn, { duration: .45, ease: "easeOut" }),
            animate(mobileRecord, mobileRest, { duration: .85, ease: recordEase }),
          ]);
        }
        mobileRotation.set(0);
        mobileRecord.set(mobileRest);
      } else {
        spin.stop();
        spin.set({ rotate: 0 });
        await record.start({ ...rest, transition: { duration: reduceMotion ? 0 : .65, ease: [.4, 0, .2, 1] } });
      }
      await activeArm.start({ rotate: mobile ? 0 : -41, y: 0, scale: 1, transition: { duration: reduceMotion ? 0 : .22 } });
      if (!alive.current) return;
      locked.current = false;
      setPhase("ready");
      requestAnimationFrame(() => {
        const target = mobileTrigger.current?.getClientRects().length ? mobileTrigger.current : trigger.current;
        target?.focus({ preventScroll: true });
      });
    }
    void returnRecord();
  }, [phase, caseOpen, playbackLayout, reduceMotion, arm, record, spin, light, mobileArm, mobileRecord, mobileRotation]);

  async function play(layout: "mobile" | "desktop") {
    if (!project || locked.current || moving) return;
    const mobile = layout === "mobile";
    const activeArm = mobile ? mobileArm : arm;
    setPlaybackLayout(layout);
    locked.current = true;
    setHover(false);

    if (!reduceMotion) {
      setPhase("lifting");
      await Promise.all([
        activeArm.start({ rotate: mobile ? -3 : -44, y: -5, scale: 1.02, transition: { duration: .3 } }),
        mobile
          ? animate(mobileRecord, mobileLift, { duration: .3, ease: recordEase })
          : record.start({
              left: "var(--ejected-left)", top: "var(--ejected-top)", width: "var(--ejected-width)",
              transition: { duration: .6, ease: recordEase },
            }),
      ]);
      if (!alive.current) return;
      setPhase("inserting");
      if (mobile && mobileStage.current) {
        // Leave the illustrated deck in view as the record travels down the page.
        const stage = mobileStage.current.getBoundingClientRect();
        const deckBottom = stage.top + stage.width * 2.03;
        const scrollBy = deckBottom + 20 - window.innerHeight;
        if (scrollBy > 0) window.scrollBy({ top: scrollBy, behavior: "smooth" });
      }
      if (mobile) await animate(mobileRecord, mobileDeck, { duration: .95, ease: recordEase });
      else await record.start({ ...deck, transition: { duration: .7, ease: recordEase } });
      if (!alive.current) return;
      setPhase("lowering");
      await activeArm.start({ rotate: mobile ? 41 : 0, y: 0, scale: 1, transition: { duration: .45, ease: "easeInOut" } });
      if (!alive.current) return;
      setPhase("spinning");
      if (mobile) animate(mobileRotation, [0, 360], { duration: 1.8, repeat: Infinity, ease: "linear" });
      else void spin.start({ rotate: [0, 360], transition: { duration: 1.8, repeat: Infinity, ease: "linear" } });
      await light.start({ opacity: [0, 1, .5, 1], transition: { duration: .8 } });
      if (!alive.current) return;
    }
    setPhase("case");
    onOpen(project);
  }

  function move(value: number) {
    if (locked.current || phase !== "ready" || moving || records.length < 2) return;
    setHover(false);
    setMoving(true);
    record.stop();
    record.set({ ...rest, opacity: 0 });
    setDirection(value);
    setIndex(current => (current + value + records.length) % records.length);
  }

  function moveMobile(value: number) {
    if (locked.current) return;
    setIndex(current => Math.max(0, Math.min(records.length - 1, current + value)));
  }

  if (!project) return null;
  const visibleSleeves = [-1, 0, 1].filter(slot => slot === 0 || records.length > 2 || (records.length === 2 && slot === 1)).map(slot => ({
    slot,
    item: records[(index + slot + records.length) % records.length],
  }));
  return <section id="featured" className={styles.featured} aria-labelledby="featured-title" aria-roledescription={es ? "carrusel de proyectos" : "project carousel"} aria-busy={phase !== "ready" && phase !== "case"} data-playback={phase}>
    <h2 id="featured-title"><RevealText>{es ? "Proyectos destacados" : "Highlighted projects"}</RevealText></h2>
    <motion.div ref={mobileStage} className={styles.mobileFeatured} style={{ "--mobile-record-transform": mobileRecord, "--mobile-record-angle": mobileAngle } as MotionStyle} data-playing={!reduceMotion && phase !== "ready" && playbackLayout === "mobile"} onKeyDown={event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      moveMobile(event.key === "ArrowRight" ? 1 : -1);
    }}>
      <div className={styles.mobileRecordViewport}>
        {records.map((item, itemIndex) => <button type="button" key={item.slug} className={styles.mobileRecord} style={{ "--offset": itemIndex - index } as CSSProperties} data-selected={itemIndex === index} ref={itemIndex === index ? mobileTrigger : undefined} disabled={phase !== "ready"} tabIndex={itemIndex === index ? 0 : -1} aria-hidden={itemIndex !== index} aria-label={es ? `Ver el caso completo de ${item.client}` : `View the full ${item.client} case`} onClick={() => {
          if (locked.current) return;
          if (itemIndex === index) void play("mobile");
          else setIndex(itemIndex);
        }}>
          <span className={styles.mobileVinyl}>
            <span className={styles.mobileVinylArt}><MobileVinyl project={item} language={language} /></span>
            <Image className={styles.mobileVinylOutline} src="/assets/mobile/selected.svg" alt="" fill sizes="(max-width: 600px) 50vw, 1px" />
          </span>
          <span className={styles.mobileRecordName}>{item.client}</span>
          <span className={styles.mobileRecordDiscipline}>{disciplineNames[item.category][language]} / {projectPeriod(item)}</span>
        </button>)}
      </div>
      <div className={styles.mobileRecordControls}>
        <button type="button" disabled={phase !== "ready" || index === 0} onClick={() => moveMobile(-1)} aria-label={es ? "Proyecto destacado anterior" : "Previous highlighted project"}><Image src="/assets/mobile/previous.svg" width={48} height={48} alt="" /></button>
        <button type="button" disabled={phase !== "ready" || index === records.length - 1} onClick={() => moveMobile(1)} aria-label={es ? "Proyecto destacado siguiente" : "Next highlighted project"}><Image src="/assets/mobile/next.svg" width={48} height={48} alt="" /></button>
      </div>
      <div className={styles.mobileDeck} aria-hidden="true">
        <Image src="/assets/records/turntable-empty.png" alt="" fill sizes="(max-width: 600px) 112vw, 1px" quality={90} />
        <motion.span className={styles.mobileDeckLight} initial={{ opacity: .15 }} animate={light} />
        <span className={styles.mobileDeckArmWrapper}>
          <span className={styles.mobileDeckArm}>
            <motion.span className={styles.mobileDeckArmMotion} initial={{ rotate: 0 }} animate={mobileArm}>
              <Image src="/assets/records/tonearm.png" alt="" fill sizes="(max-width: 600px) 94vw, 1px" quality={90} />
            </motion.span>
          </span>
        </span>
      </div>
    </motion.div>
    <div className={styles.sceneViewport} onKeyDown={event => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
    }}><div className={styles.scene}>
      <div className={styles.turntable} data-desktop-turntable aria-label={es ? "Tocadiscos" : "Turntable"}>
        <Image src="/assets/records/turntable-empty.png" alt="" fill sizes="(max-width: 600px) 87vw, 52vw" quality={90} priority />
        <motion.span className={styles.playerLight} initial={{ opacity: .15 }} animate={light} aria-hidden="true" />
      </div>
      <motion.div className={`${styles.turntable} ${styles.tonearm}`} initial={{ rotate: -41 }} animate={arm} aria-hidden="true"><Image src="/assets/records/tonearm.png" alt="" fill sizes="(max-width: 600px) 87vw, 52vw" quality={90} priority /></motion.div>
      <motion.div className={styles.record} initial={rest} animate={record} aria-hidden="true"><motion.div className={styles.spinningRecord} animate={spin}><Image src="/assets/records/vinyl-original.png" alt="" fill sizes="(max-width: 600px) 51vw, 33vw" quality={90} priority /><span className={styles.recordLabel} data-desktop-label={project.slug}><ProjectCover project={project} language={language} /></span><span className={styles.recordSpindle} data-desktop-spindle /></motion.div></motion.div>
      <div className={styles.albumRack} aria-hidden="true">
        <AnimatePresence initial={false} custom={direction}>
          {visibleSleeves.map(({ slot, item }) => <motion.div
            className={styles.albumSleeve}
            key={item.slug}
            data-sleeve={item.slug}
            data-slot={slot}
            initial={{ left: "var(--side-left)", top: direction > 0 ? "108%" : "-30%", width: "var(--side-width)", opacity: 0, rotate: direction > 0 ? 6 : -6 }}
            animate={{
              left: slot === 0 ? "var(--sleeve-left)" : "var(--side-left)",
              top: slot === 0 ? "var(--sleeve-top)" : slot < 0 ? "var(--previous-top)" : "var(--next-top)",
              width: slot === 0 ? "var(--sleeve-width)" : "var(--side-width)",
              opacity: slot === 0 ? 1 : .55,
              rotate: slot === 0 ? 0 : slot < 0 ? -5 : 5,
            }}
            exit="leave"
            variants={{ leave: (value: number) => ({ top: value > 0 ? "-30%" : "108%", opacity: 0, transition: { duration: reduceMotion ? 0 : .55, ease: [.4, 0, .2, 1] } }) }}
            transition={{ duration: reduceMotion ? 0 : .82, delay: reduceMotion ? 0 : slot === 0 ? .12 : slot === direction ? .22 : 0, ease: [.22, 1, .36, 1] }}
            style={{ zIndex: slot === 0 ? 3 : 1 }}
            onAnimationComplete={() => { if (slot === 0) setMoving(false); }}
          ><ProjectCover project={item} language={language} priority={slot === 0} /></motion.div>)}
        </AnimatePresence>
      </div>
      <button ref={trigger} className={styles.albumHitArea} type="button" aria-label={es ? `Ver el caso completo de ${project.client}` : `View the full ${project.client} case`} onPointerEnter={event => { if (event.pointerType === "mouse" && phase === "ready" && !moving) setHover(true); }} onPointerLeave={() => setHover(false)} onFocus={event => { if (phase === "ready" && !moving && event.currentTarget.matches(":focus-visible")) setHover(true); }} onBlur={() => setHover(false)} onClick={() => void play("desktop")} disabled={phase !== "ready" || moving} />
      {records.length > 1 && <div className={styles.recordControls}><button type="button" onClick={() => move(-1)} disabled={phase !== "ready" || moving} aria-label={es ? "Proyecto destacado anterior" : "Previous highlighted project"}><Arrow up /></button><button type="button" onClick={() => move(1)} disabled={phase !== "ready" || moving} aria-label={es ? "Proyecto destacado siguiente" : "Next highlighted project"}><Arrow /></button></div>}
      <p className={styles.selectedInfo} aria-live="polite" aria-atomic="true"><span>{project.client}</span><span aria-hidden="true">/</span><span>{disciplineNames[project.category][language]} {projectPeriod(project)}</span></p>
    </div></div>
  </section>;
}
