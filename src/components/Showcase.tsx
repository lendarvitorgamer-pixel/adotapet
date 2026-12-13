import { Check, Download, FileText, ShoppingBag } from "lucide-react";
import { docs, steps } from "../config/copy";
import { testimonials, price, demo } from "../config/site";
import { theo, examples } from "../lib/pet";
import { Document, IdentityBack, Photo } from "./Documents";
import { Expand, Buy, Offer, GalleryRail } from "./Actions";
export function Showcase() {
  return (
    <section id="kit" className="wrap section">
      <h2>O que vem no kit?</h2>
      <p>
        Você cadastra seu pet uma única vez e recebe os 8 documentos
        personalizados.
      </p>
      <div className="gridDocs">
        {docs.map(({ label, items }, index) => (
          <article key={label}>
            <Expand
              label={"Ampliar " + label}
              extra={index === 0 ? <IdentityBack pet={theo} /> : null}
            >
              <Document index={index} />
            </Expand>
            <div>
              <h3>{label}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {index === 5 && (
                <small>QR demonstrativo • Contato ainda inativo</small>
              )}
            </div>
          </article>
        ))}
      </div>
      <Buy />
    </section>
  );
}
const scenes = [
  ["RG de Theo", "cena0", 0],
  ["Certidão emoldurada", "cena1", 1],
  ["RG na carteira", "cena2", 0],
  ["Caderneta de Chico", "cena3", 4],
  ["Tag na coleira", "collar", 5],
  ["Kit para imprimir", "cena0", 6],
  ["RG em mãos", "cena6", 0],
  ["Certidão de Chico", "cena7", 2],
] as const;
export function Gallery() {
  return (
    <>
      {testimonials.length > 0 && (
        <section className="wrap section">
          <h2>Veja o que dizem os tutores que já fizeram o kit</h2>
          <div className="rail">
            {testimonials.map((t) => (
              <blockquote key={t.name}>
                {t.photo && <img loading="lazy" alt="" src={t.photo} />}
                {t.text}
                <cite>{t.name}</cite>
              </blockquote>
            ))}
          </div>
        </section>
      )}
      <section className="wrap gallery">
        <h2>Olha como ficam os documentos!</h2>
        <p>Exemplos ilustrativos • Toque para ampliar</p>
        <GalleryRail>
          {scenes.map(([label, photo, index], i) => (
            <Expand label={label} key={label}>
              <div className={"scene s" + i}>
                <img alt={label} src={"/" + photo + ".webp"} loading="lazy" />
                <Document
                  index={index}
                  pet={i === 3 || i === 7 ? examples[2] : theo}
                />
                {i === 5 && (
                  <>
                    <Document index={1} />
                    <Document />
                  </>
                )}
              </div>
            </Expand>
          ))}
        </GalleryRail>
      </section>
    </>
  );
}
export function Steps() {
  return (
    <section id="como" className="section wrap">
      <h2>Veja como é simples!</h2>
      <p>
        Você preenche os dados uma única vez e nós preparamos os oito
        documentos.
      </p>
      <div className="steps">
        {steps.map(([title, desc], i) => (
          <article key={title}>
            <div className="screen" aria-hidden>
              {i === 0 ? (
                <>
                  <ShoppingBag /> Kit completo
                  <hr />
                  RG + Certidão + 6 bônus<b>Total　{price}</b>
                </>
              ) : i === 1 ? (
                <>
                  <Photo pet={theo} />
                  <b>Theo Pereira</b>
                  <span>Vira-lata caramelo</span>
                </>
              ) : (
                <>
                  <FileText /> Documentos de Theo
                  <hr />8 arquivos PDF
                  <b>
                    <Download size={14} /> Baixar kit
                  </b>
                </>
              )}
            </div>
            <div>
              <h3>
                {i + 1}. {title}
              </h3>
              <p>{desc}</p>
            </div>
          </article>
        ))}
      </div>
      <Buy />
      <small>{demo}</small>
    </section>
  );
}
export function Pricing() {
  return (
    <Offer>
      <p>RG personalizado, certidão de adoção e mais 6 bônus.</p>
      <ul>
        {docs.map(({ label }, i) => (
          <li key={label}>
            <Check />
            {i < 2 ? <strong>{label}</strong> : label}
          </li>
        ))}
      </ul>
      <p>
        Um único cadastro • Arquivos digitais em PDF
        <br />
        Prontos para impressão • Sem mensalidade
      </p>
      <div className="cost">
        Kit completo por <strong>{price}</strong>
      </div>
    </Offer>
  );
}
