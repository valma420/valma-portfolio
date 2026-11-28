import Image from "next/image";
import type { Language } from "@/lib/projects/types";
import { RevealText } from "./scroll-reveal";
import original from "../../app/page.module.css";
import styles from "./records.module.css";

const tools = [
  ["Adobe Illustrator", "illustrator"], ["Adobe Photoshop", "photoshop"], ["Adobe InDesign", "indesign"], ["Adobe After Effects", "after-effects"], ["Figma", "figma"], ["CapCut", "capcut"], ["Canva", "canva"],
];

export function DesignerSection({ language }: { language: Language }) {
  const es = language === "es";
  return <section className={`${original.about} ${styles.designerDark}`} id="about" aria-labelledby="about-title">
    <h2 className={original.aboutTitle} id="about-title" lang="en" style={{ color: "var(--cream)" }}><span><RevealText>THE</RevealText></span>{" "}<span><RevealText>DESIGNER</RevealText></span></h2>
    <div className={`${original.aboutGrid} ${styles.designerGrid}`}>
      <div className={`${original.portrait} ${styles.designerPortrait}`}><Image src="/assets/portrait.png" fill sizes="(max-width: 700px) 90vw, 28vw" alt={es ? "Retrato de Valentina Massó" : "Portrait of Valentina Massó"} /></div>
      <div className={`${original.bio} ${styles.designerBio}`} style={{ color: "var(--cream)" }}>
        <div><h3>_VALENTINA MASSO_</h3><p>{es ? "Soy estudiante de Diseño Gráfico en Argentina. Creo identidades y piezas digitales que comunican con claridad y personalidad. Mi trabajo se enfoca en identidad de marca, redes sociales y diseño UX/UI, buscando soluciones visuales auténticas que conecten de forma directa con cada audiencia." : "I’m a Graphic Design student based in Argentina. I create identities and digital pieces that communicate with clarity and personality. My work focuses on branding, social media, and UX/UI, with an emphasis on authentic visual solutions that connect directly with each audience."}</p></div>
        <div><h3>{es ? "CONTACTO" : "CONTACT INFO"}</h3><a href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><div className={original.socialLinks}><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a></div></div>
      </div>
      <div className={original.skills} style={{ color: "var(--cream)" }}>
        <div><h3>{es ? "HERRAMIENTAS" : "TECHNICAL SKILLS"}</h3><ul className={`${original.toolList} ${styles.designerTools}`} aria-label={es ? "Herramientas de diseño" : "Design tools"}>{tools.map(([name, asset]) => <li key={name} title={name}><Image src={`/assets/${asset}.png`} width={56} height={56} alt={name} /></li>)}</ul></div>
        <div><h3>{es ? "IDIOMAS" : "LANGUAGES"}</h3><p>{es ? <>Español - Nativo<br />Inglés - Avanzado</> : <>Spanish - Native<br />English - Advanced</>}</p></div>
      </div>
    </div>
  </section>;
}
