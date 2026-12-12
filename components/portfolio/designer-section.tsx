import Image from "next/image";
import type { Language } from "@/lib/projects/types";
import { RevealText, useScrollReveal } from "./scroll-reveal";
import s from "./designer-section.module.css";

const tools = [
  ["Adobe Photoshop", "photoshop"], ["Adobe Illustrator", "illustrator"],
  ["Adobe InDesign", "indesign"], ["Adobe After Effects", "after-effects"],
  ["Figma", "figma"], ["Canva", "canva"], ["CapCut", "capcut"],
];

export function DesignerSection({ language }: { language: Language }) {
  const es = language === "es";
  const photo = useScrollReveal<HTMLDivElement>(s.photo, 60, "media");
  const biography = useScrollReveal<HTMLDivElement>(s.biography, 120);
  const details = useScrollReveal<HTMLDivElement>(s.details, 180);
  return <section className={s.designer} id="about" aria-labelledby="about-title">
    <h2 className={s.title} id="about-title" lang="en"><RevealText>The Designer</RevealText></h2>
    <div className={s.grid}>
      <div {...photo}>
        <div className={s.photoArtwork}>
          <div className={s.portrait}><Image src="/assets/designer/portrait-hd.webp" fill unoptimized alt={es ? "Retrato de Valentina Massó" : "Portrait of Valentina Massó"} /></div>
          <span className={s.pin}><Image src="/assets/designer/safety-pin.png" width={141} height={141} alt="" /></span>
        </div>
      </div>
      <div {...biography}>
        <div><h3>Valentina Massó</h3><p>{es ? "Soy estudiante de Diseño Gráfico en Argentina. Me interesa cómo una misma disciplina puede formar parte de rubros tan distintos. Esa curiosidad me lleva a explorar sus posibilidades y a buscar formas de comunicar ideas visualmente." : "I’m a graphic design student based in Argentina. I’m interested in how one discipline can play a role in so many different fields. That curiosity drives me to explore its possibilities and find ways to communicate ideas visually."}</p></div>
        <div className={s.tools}><h3>{es ? "Herramientas" : "Tools"}</h3><ul className={s.toolList} aria-label={es ? "Herramientas de diseño" : "Design tools"}>{tools.map(([name, asset]) => <li key={asset} title={name} data-tool={asset}><Image src={`/assets/designer/${asset}-retina.webp`} width={46} height={45} unoptimized alt={name} /></li>)}</ul></div>
      </div>
      <div {...details}>
        <div className={s.specialties}>
          <div><h3>{es ? "Disciplinas" : "Disciplines"}</h3><ul><li>Branding</li><li>Social Media</li><li>UX/UI</li><li>{es ? "Sistemas gráficos" : "Graphic Systems"}</li><li>{es ? "Diseño editorial" : "Editorial Design"}</li></ul></div>
          <div><h3>{es ? "Idiomas" : "Languages"}</h3><p>{es ? <>Español - Nativo<br />Inglés - Avanzado</> : <>Spanish - Native<br />English - Advanced</>}</p></div>
        </div>
        <div className={s.contact}><h3>{es ? "Contacto" : "Get in touch"}</h3><a className={s.mail} href="mailto:vm.valentinamasso@gmail.com">vm.valentinamasso@gmail.com</a><div className={s.socials}><a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance</a><a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram</a></div></div>
      </div>
    </div>
  </section>;
}
