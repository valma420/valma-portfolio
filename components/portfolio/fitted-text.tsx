"use client";

import { useLayoutEffect, useRef } from "react";
import s from "./fitted-text.module.css";

/** Keep words whole, shrinking only when one word is wider than its column. */
export function FittedText({ children }: { children: string }) {
  const container = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const box = container.current;
    const content = text.current;
    if (!box || !content) return;
    let active = true;
    let scale = 1;
    content.style.fontSize = "1em";
    const fit = () => {
      if (!active || !box.clientWidth) return;
      const widest = Math.max(...Array.from(content.children, word => (word as HTMLElement).offsetWidth / scale));
      const next = Math.min(1, (box.clientWidth - 1) / widest);
      if (Math.abs(next - scale) < .001) return;
      scale = next;
      content.style.fontSize = `${scale}em`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    void document.fonts.ready.then(fit);
    return () => { active = false; observer.disconnect(); };
  }, [children]);

  return <span className={s.container} ref={container}><span className={s.text} ref={text}>{children.split(/(\s+)/).map((part, i) => /\s/.test(part) ? part : <span className={s.word} key={i}>{part}</span>)}</span></span>;
}
