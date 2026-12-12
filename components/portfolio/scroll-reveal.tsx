"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import s from "./scroll-reveal.module.css";

const revealInset = 144;

type RevealVariant = "rise" | "media" | "group";

export function useScrollReveal<T extends HTMLElement>(className = "", delay?: number, variant: RevealVariant = "rise", inset: 12 | typeof revealInset = revealInset) {
  const ref = useRef<T>(null);
  const visible = useInView(ref, { once: true, amount: "some", margin: `0px 0px -${inset}px 0px` });

  useEffect(() => {
    const node = ref.current;
    // Hold content below the reveal line after hydration; without JS it stays readable.
    if (node && node.getBoundingClientRect().top >= window.innerHeight - inset && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.revealPending = "true";
    }
  }, [inset]);

  return { ref, "data-reveal-variant": variant, "data-reveal-visible": visible, className: `${s.reveal} ${className}`, style: delay === undefined ? undefined : { "--reveal-delay": `${delay}ms` } as CSSProperties };
}

export function ScrollReveal({ children, className = "", delay, variant }: { children: ReactNode; className?: string; delay?: number; variant?: RevealVariant }) {
  const reveal = useScrollReveal<HTMLDivElement>(className, delay, variant);
  return <div {...reveal}>{children}</div>;
}

export function RevealText({ children, block = false }: { children: ReactNode; block?: boolean }) {
  const reveal = useScrollReveal<HTMLSpanElement>(s.text);
  return <span className={s.textMask} data-block={block || undefined}><span {...reveal}>{children}</span></span>;
}
