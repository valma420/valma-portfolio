"use client";

import type { FormEvent } from "react";
import { SiteNavigation } from "./site-navigation";
import { useLanguage, usePageMetadata } from "./language-provider";
import common from "./records.module.css";
import s from "./contact-page.module.css";

const email = "vm.valentinamasso@gmail.com";

export function ContactPage() {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  usePageMetadata(es ? "Contacto — VALMA" : "Contact — VALMA", es ? "Contactá a Valentina Massó para conversar sobre tu proyecto de diseño." : "Contact Valentina Massó to discuss your design project.");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = [fields.get("firstName"), fields.get("lastName")].filter(Boolean).join(" ").trim();
    const subject = `${es ? "Consulta de diseño" : "Design enquiry"} / ${name}`;
    const body = `${fields.get("message")}\n\n${name}\n${fields.get("email")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <main className={common.page}>
    <SiteNavigation categoryPage contactPage language={language} onLanguageChange={toggleLanguage} />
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
        </aside>
        <form className={s.form} onSubmit={prepareEmail}>
          <fieldset className={s.nameFields}><legend>{es ? "Nombre" : "Name"}</legend>
            <label>{es ? "Nombre" : "First name"}<input name="firstName" autoComplete="given-name" required maxLength={80} /></label>
            <label>{es ? "Apellido" : "Last name"}<input name="lastName" autoComplete="family-name" maxLength={80} /></label>
          </fieldset>
          <label>{es ? "Correo electrónico" : "Email"}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label className={s.messageField}>{es ? "Mensaje" : "Message"}<textarea name="message" rows={4} required maxLength={2000} /></label>
          <div className={s.formAction}><button type="submit">{es ? "ENVIAR" : "SEND"}</button></div>
        </form>
      </div>
    </section>
  </main>;
}
