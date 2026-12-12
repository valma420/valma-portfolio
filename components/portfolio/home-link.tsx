import Link from "next/link";
import { requestPortfolioHome } from "./portfolio-return";
import type { ReactNode } from "react";
import type { Language } from "@/lib/projects/types";

export function HomeLink({ children, className, language, onActivate }: {
  children: ReactNode;
  className: string;
  language: Language;
  onActivate?: () => void;
}) {
  return (
    <Link
      href="/"
      className={className}
      aria-label={language === "es" ? "Volver al inicio" : "Back to home"}
      onNavigate={event => {
        onActivate?.();
        if (window.location.pathname !== "/") { requestPortfolioHome(); return; }

        event.preventDefault();
        if (window.location.hash) window.history.replaceState(window.history.state, "", `/${window.location.search}`);
        window.scrollTo({ top: 0, behavior: "instant" });
      }}
    >
      {children}
    </Link>
  );
}
