import { Fragment, useState } from "react";
import { Check, ZoomIn } from "lucide-react";
import { docs, steps, included } from "../config/copy";
import { action, demo, price } from "../config/site";
import { examples, theo, type Pet } from "../lib/pet";
import { checkout } from "../lib/checkout";
import { Document, Photo } from "./Documents";
import { CTA } from "./Intro";
import { Options } from "./Generator";
function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>
          <Check />
          {item}
        </li>
      ))}
    </ul>
  );
}
export function Showcase() {
  const [color, setColor] = useState("Verde");
  return (
    <section id="kit">
      <div className="heading">
        <h2>Olha tudo que vem no kit do seu pet</h2>
        <p>
          Você personaliza uma vez e recebe os oito documentos com os dados do
          seu companheiro.
        </p>
      </div>
      {docs.map(({ title, desc, label, items }, i) => (
        <Fragment key={title}>
          <article className={"product item" + i}>
            <div className="wrap duo">
              <div className="display">
                <Document index={i} pet={i === 1 ? { ...theo, color } : theo} />
                {i === 1 && <Options value={color} change={setColor} />}
              </div>
              <div>
                <div className="script">
                  {i === 0
                    ? "Um pedacinho da história de vocês"
                    : label.toLocaleLowerCase("pt-BR")}
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <List items={items} />
                {i === 4 && (
                  <small>
                    Material complementar de organização. Não substitui a
                    documentação emitida pelo médico-veterinário.
                  </small>
                )}
                {i === 5 && (
                  <small>
                    QR Code demonstrativo. A página de contato ainda não está
                    disponível.
                  </small>
                )}
                {i === 7 && <CTA>Quero os 8 documentos por {price}</CTA>}
              </div>
            </div>
          </article>
          {i === 2 && (
            <div className="bridge">
              <h3>Já imaginou esses documentos com a carinha do seu pet?</h3>
              <CTA>Quero ver como fica</CTA>
              <small>Prévia gratuita • Kit completo por {price}</small>
            </div>
          )}
        </Fragment>
      ))}
    </section>
  );
}
export function Safety() {
  return (
    <section className="dark">
      <div className="wrap duo blockSpace">
        <div className="safety">
          <img src="/collar.webp" alt="Coleira verde" loading="lazy" />
          <Document index={5} />
          <div className="phone">
            <Photo pet={theo} />
            <b>Theo Pereira</b>Canino • SRD<span>Contatar tutor</span>
            <small>Demonstração</small>
          </div>
        </div>
        <div>
          <h2>Uma ajudinha para ele voltar pra casa</h2>
          <p>Imagine que alguém encontra seu pet na rua.</p>
          <p>
            Ao escanear o QR Code da coleira, essa pessoa poderá ver as
            informações que você autorizou e entrar em contato com a sua
            família.
          </p>
          <ol>
            <li>Personalize a identificação.</li>
            <li>Imprima e coloque a tag na coleira.</li>
            <li>Quem encontrar seu pet poderá consultar seus contatos.</li>
          </ol>
          <small>
            A tag funciona mediante leitura do QR Code. Não possui rastreamento
            por GPS.
          </small>
          <b>Exemplo visual • QR Code e contato ainda inativos.</b>
        </div>
      </div>
    </section>
  );
}
export function Gallery({ show }: { show: (p: Pet) => void }) {
  return (
    <section className="mint blockSpace">
      <div className="wrap">
        <div className="heading">
          <h2>Cada pet tem uma história</h2>
          <p>Conheça alguns exemplos de como os documentos podem ficar.</p>
        </div>
        <div className="gallery">
          {examples.map((p) => (
            <button
              key={p.name}
              onClick={() => show(p)}
              aria-label={"Ampliar RG de " + p.name}
            >
              <Photo pet={p} />
              <Document pet={p} />
              <b>
                {p.name} {p.family} <ZoomIn size={18} />
              </b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Steps() {
  return (
    <section id="como" className="wrap blockSpace text-center">
      <h2>É só escolher a foto. O resto é bem simples.</h2>
      <div className="steps">
        {steps.map(([title, desc], i) => (
          <div key={title}>
            <div className="sample">
              {i === 0 ? (
                <figure>
                  <Photo pet={theo} />
                  <figcaption>Theo Pereira</figcaption>
                </figure>
              ) : i === 1 ? (
                <Document preview />
              ) : (
                <div className="mini">
                  <Document index={0} />
                  <Document />
                </div>
              )}
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
      <CTA>Começar agora</CTA>
      <small>{demo}</small>
    </section>
  );
}
export function Offer({ pet, show }: { pet: Pet | null; show: () => void }) {
  return (
    <section id="oferta" className="mint blockSpace">
      <div className="wrap offer">
        <h2>
          {pet ? (
            "Os documentos do " + pet.name + " estão quase prontos!"
          ) : (
            <>
              Ele já faz parte da sua família.
              <br />
              Agora só falta o documento.
            </>
          )}
        </h2>
        <p>Personalize o kit completo com a foto e os dados do seu pet.</p>
        <div className="duo">
          <div className="bundle">
            {docs.map((d, i) => (
              <Document key={d.title} index={i} pet={pet || theo} />
            ))}
          </div>
          <List items={included} />
        </div>
        <div className="price">
          Kit completo por apenas<strong>{price}</strong>Pagamento único.
        </div>
        <button className="cta" onClick={() => checkout(pet, show)}>
          {action}
        </button>
        <small>Entrega digital • Acesso após confirmação do pagamento</small>
        <b>{demo}</b>
      </div>
    </section>
  );
}
