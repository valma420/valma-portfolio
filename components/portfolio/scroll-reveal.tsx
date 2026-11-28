"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./scroll-reveal.module.css";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const visible = useInView(ref, { once: true, amount: .1, margin: "0px 0px -12px 0px" });

  useEffect(() => {
    const node = ref.current;
    // Only hide offscreen content after hydration, so it stays readable without JS.
    if (node && node.getBoundingClientRect().top >= window.innerHeight && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.revealPending = "true";
    }
  }, []);

  return { ref, "data-reveal-visible": visible };
}

export function ScrollReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reveal = useReveal<HTMLDivElement>();
  return <div {...reveal} className={`${s.reveal} ${className}`}>{children}</div>;
}

export function RevealText({ children }: { children: ReactNode }) {
  const reveal = useReveal<HTMLSpanElement>();
  return <span className={s.textMask}><span {...reveal} className={`${s.reveal} ${s.text}`}>{children}</span></span>;
}
