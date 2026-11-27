"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Language } from "@/lib/projects/types";
import { SiteNavigation } from "./site-navigation";
import common from "./records.module.css";
import s from "./contact-page.module.css";

const email = "vm.valentinamasso@gmail.com";

export function ContactPage() {
  const [language, setLanguage] = useState<Language>("es");
  const es = language === "es";

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = [fields.get("firstName"), fields.get("lastName")].filter(Boolean).join(" ").trim();
    const subject = `${es ? "Consulta de diseño" : "Design enquiry"} / ${name}`;
    const body = `${fields.get("message")}\n\n${name}\n${fields.get("email")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <main className={common.page}>
    <SiteNavigation categoryPage contactPage language={language} onLanguageChange={() => setLanguage(value => value === "es" ? "en" : "es")} />
    <section className={s.contact} aria-labelledby="contact-heading">
      <h1 id="contact-heading">{es ? "Hablemos." : "Contact me."}</h1>
      <div className={s.columns}>
        <aside className={s.details}>
          <a className={s.mail} href={`mailto:${email}`}>{email}</a>
          <p>Buenos Aires, Argentina</p>
          <nav aria-label={es ? "Redes sociales" : "Social links"}>
            <a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance ↗</a>
            <a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </nav>
          <Link className={s.back} href="/">← {es ? "Volver al inicio" : "Back home"}</Link>
        </aside>
        <form className={s.form} onSubmit={prepareEmail}>
          <fieldset className={s.nameFields}><legend>{es ? "Nombre" : "Name"}</legend>
            <label>{es ? "Nombre (obligatorio)" : "First name (required)"}<input name="firstName" autoComplete="given-name" required maxLength={80} /></label>
            <label>{es ? "Apellido" : "Last name"}<input name="lastName" autoComplete="family-name" maxLength={80} /></label>
          </fieldset>
          <label>{es ? "Email (obligatorio)" : "Email (required)"}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>{es ? "Mensaje (obligatorio)" : "Message (required)"}<textarea name="message" rows={4} required maxLength={2000} /></label>
          <div className={s.formAction}><button type="submit">{es ? "Enviar por email" : "Send by email"} ↗</button><p>{es ? "Se abre tu aplicación de correo con el mensaje preparado." : "Opens your email app with the message ready to send."}</p></div>
        </form>
      </div>
    </section>
  </main>;
}
