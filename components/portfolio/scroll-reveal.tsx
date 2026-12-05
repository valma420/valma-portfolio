"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import s from "./scroll-reveal.module.css";

export function useScrollReveal<T extends HTMLElement>(className = "", delay?: number) {
  const ref = useRef<T>(null);
  const visible = useInView(ref, { once: true, amount: "some", margin: "0px 0px -8px 0px" });

  useEffect(() => {
    const node = ref.current;
    // Only hide offscreen content after hydration, so it stays readable without JS.
    if (node && node.getBoundingClientRect().top >= window.innerHeight && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.revealPending = "true";
    }
  }, []);

  return { ref, "data-reveal-visible": visible, className: `${s.reveal} ${className}`, style: delay === undefined ? undefined : { "--reveal-delay": `${delay}ms` } as CSSProperties };
}

export function ScrollReveal({ children, className = "", delay }: { children: ReactNode; className?: string; delay?: number }) {
  const reveal = useScrollReveal<HTMLDivElement>(className, delay);
  return <div {...reveal}>{children}</div>;
}

export function RevealText({ children, block = false }: { children: ReactNode; block?: boolean }) {
  const reveal = useScrollReveal<HTMLSpanElement>(s.text);
  return <span className={s.textMask} data-block={block || undefined}><span {...reveal}>{children}</span></span>;
}
