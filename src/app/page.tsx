import { Shop, Preview } from "../components/Actions";
import { Intro } from "../components/Intro";
import { Gallery, Showcase, Steps, Pricing } from "../components/Showcase";
import { Logo } from "../components/Documents";
import { faq } from "../config/copy";
import { info, links, demo } from "../config/site";
export default function Page() {
  return (
    <Shop>
      <main>
        <Intro />
        <Showcase />
        <Gallery />
        <Preview />
        <Steps />
        <Pricing />
        <section id="duvidas" className="section wrap">
          <h2>Ficou alguma dúvida?</h2>
          <p>{demo}</p>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <p>Documentos personalizados para quem faz parte da família.</p>
          <div className="footlinks">
            <a href="#inicio">Início</a>
            {links.slice(0, 3).map(([title, url]) => (
              <a key={url} href={url}>
                {title}
              </a>
            ))}
          </div>
          {Object.entries(info).map(([title, text]) => (
            <details key={title}>
              <summary>{title}</summary>
              {text}
            </details>
          ))}
          <small>
            Os documentos possuem caráter recreativo, comemorativo e
            informativo, sem validade oficial. Não substituem registros
            governamentais ou documentação veterinária.
          </small>
        </div>
      </footer>
    </Shop>
  );
}
