"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

const positions = new Map<string, number>();
const returnKey = (path: string) => `valma-return:${path}`;
const positionKey = (path: string) => `valma-scroll:${path}`;
function savedPosition(path: string) {
  const cached = positions.get(path);
  if (cached !== undefined) return cached;
  const saved = sessionStorage.getItem(positionKey(path));
  return saved === null ? undefined : Number(saved);
}
let pending: { path: string; fallback?: string; restart?: boolean } | undefined;

export function rememberPortfolioPosition(path: string, top: number) {
  positions.set(path, top);
  sessionStorage.setItem(positionKey(path), String(top));
  sessionStorage.setItem(returnKey(path), "1");
}

export function requestPortfolioReturn(path: string, fallback?: string) {
  pending = { path, fallback };
}

export function scrollToHomeSection(event: { preventDefault(): void }, id: string) {
  if (location.pathname !== "/") return;
  const section = document.getElementById(id);
  if (!section) return;
  event.preventDefault();
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  section.scrollIntoView();
}

export function requestPortfolioHome() {
  sessionStorage.removeItem(returnKey("/"));
  pending = { path: "/", restart: true };
}

export function usePortfolioReturn(path: string, viewport?: RefObject<HTMLDivElement | null>) {
  const entrance = useRef<{ path: string; top?: number; anchorId: string } | null>(null);
  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const savedBack = navigation?.type === "back_forward" || sessionStorage.getItem(returnKey(path)) === "1";
    const visit = pending?.path === path ? pending
      : savedBack ? { path, fallback: path === "/" ? "categories" : undefined } : undefined;
    if (visit || entrance.current?.path !== path) {
      if (visit) pending = undefined;
      sessionStorage.removeItem(returnKey(path));
      entrance.current = {
        path,
        top: visit?.restart ? 0 : visit ? savedPosition(path) : undefined,
        anchorId: visit?.fallback ?? (path === "/" ? location.hash.slice(1) : ""),
      };
    }
    const { top, anchorId } = entrance.current ?? { anchorId: "" };
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const restore = () => {
      if (viewport?.current) {
        viewport.current.scrollTo({ top: top ?? 0, behavior: "instant" });
      } else if (top !== undefined) {
        window.scrollTo({ top, behavior: "instant" });
      } else if (anchorId && document.getElementById(anchorId)) {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    restore();
    // Consume a direct section link; a duplicated tab then starts at the cover.
    const frame = requestAnimationFrame(() => {
      restore();
      if (path === "/" && location.hash)
        history.replaceState(history.state, "", location.pathname + location.search);
    });
    const onBack = () => {
      if (location.pathname === path) return;
      rememberPortfolioPosition(path, viewport?.current?.scrollTop ?? window.scrollY);
      requestPortfolioReturn(location.pathname, location.pathname === "/" ? "categories" : undefined);
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted || location.pathname !== path) return;
      const saved = savedPosition(path);
      if (saved === undefined) return;
      if (viewport?.current) viewport.current.scrollTo({ top: saved, behavior: "instant" });
      else window.scrollTo({ top: saved, behavior: "instant" });
    };
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onBack, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onBack, true);
      history.scrollRestoration = previousRestoration;
    };
  }, [path, viewport]);
}
