import Link from "next/link";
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
      href="/#home"
      className={className}
      aria-label={language === "es" ? "Volver al inicio" : "Back to home"}
      onNavigate={event => {
        onActivate?.();
        if (window.location.pathname !== "/" || window.location.search) return;

        event.preventDefault();
        if (window.location.hash !== "#home") window.history.pushState(null, "", "#home");
        window.scrollTo({ top: 0, behavior: "instant" });
      }}
    >
      {children}
    </Link>
  );
}
