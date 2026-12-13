import { Check, LockKeyhole, ArrowRight } from "lucide-react";
import { Bundle, Logo } from "./Documents";
import { price, links } from "../config/site";
import { Buy, MenuLinks } from "./Actions";
export function Intro() {
  return (
    <>
      <header id="inicio" className="wrap top">
        <Logo />
        <MenuLinks links={links} />
      </header>
      <section className="hero">
        <div className="wrap">
          <div className="intro">
            <h1>
              Agora seu pet também pode ter o <em>sobrenome da família!</em>
            </h1>
            <p>
              Crie o RG e a certidão de adoção com a foto do seu pet e receba
              mais 6 documentos personalizados.
            </p>
            <ul>
              {[
                "RG Pet personalizado",
                "Certidão de adoção",
                "Mais 6 bônus inclusos",
              ].map((x) => (
                <li key={x}>
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="stage">
            <Bundle />
            <ol>
              <li>
                <b>1</b>Escolha seu kit
              </li>
              <li>
                <b>2</b>Cadastre seu pet
              </li>
              <li>
                <b>3</b>Baixe os documentos
              </li>
            </ol>
          </div>
          <div className="purchase">
            <div className="cost">
              Kit completo por <strong>{price}</strong>
            </div>
            <Buy hero />
            <small>
              <LockKeyhole size={14} /> Pagamento único • Entrega digital
            </small>
            <a href="#criar">
              Ver como fica com meu pet <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
