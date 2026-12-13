"use client";
import { useState, useEffect, useRef } from "react";
import { Plus, X } from "lucide-react";
import { Intro, Benefits, Story, CTA } from "../components/Intro";
import { Document, Logo } from "../components/Documents";
import { Generator } from "../components/Generator";
import {
  Showcase,
  Safety,
  Gallery,
  Steps,
  Offer,
} from "../components/Showcase";
import { price, demo, info } from "../config/site";
import { faq } from "../config/copy";
import type { Pet } from "../lib/pet";
import { track } from "../lib/analytics";
function MobileBar() {
  const [visible, set] = useState(false);
  useEffect(() => {
    const blocked = new Set<Element>();
    const hero = document.querySelector(".hero")!;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) blocked.add(entry.target);
          else blocked.delete(entry.target);
        }
        set(!blocked.size && hero.getBoundingClientRect().bottom <= 0);
      },
      { rootMargin: "0px 0px 2px" },
    );
    document
      .querySelectorAll(".hero,main .cta,#criar,footer")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <aside inert={!visible} className={visible ? "visible" : ""}>
      <div>
        Kit completo<b>{price}</b>
      </div>
      <CTA>Criar meu kit</CTA>
    </aside>
  );
}
export default function Page() {
  const [pet, save] = useState<Pet | null>(null);
  const [content, set] = useState<Pet | string>("");
  const modal = useRef<HTMLDialogElement>(null);
  function show(value: Pet | string) {
    set(value);
    modal.current?.showModal();
  }
  useEffect(() => {
    track("PageView");
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          track(e.target.id === "kit" ? "ViewContent" : "OfferViewed");
          observer.unobserve(e.target);
        }
    });
    document
      .querySelectorAll("#kit,#oferta")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <main>
        <div className="top">
          <Intro />
        </div>
        <Benefits />
        <Story />
        <Showcase />
        <Safety />
        <Generator save={save} />
        <Gallery show={show} />
        <Steps />
        <Offer pet={pet} show={() => show(demo)} />
        <section className="wrap blockSpace questions" id="duvidas">
          <h2>Ficou alguma dúvida?</h2>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section className="mint">
          <div className="wrap duo closing">
            <img loading="lazy" src="/cat.webp" alt="Gato recebendo carinho" />
            <div>
              <h2>Talvez ele nunca saiba o que está escrito nesse papel.</h2>
              <p>Mas você sabe o quanto aquele dia mudou a vida de vocês.</p>
              <CTA>Quero guardar essa lembrança</CTA>
              <small>Kit completo por {price}</small>
            </div>
          </div>
        </section>
      </main>
      <footer className="dark">
        <div className="wrap">
          <Logo />
          <p>
            Documentos personalizados para os companheiros que fazem parte da
            nossa família.
          </p>
          <div className="flex flex-wrap gap-5 justify-center">
            <a href="#inicio">Início</a>
            <a href="#kit">Conheça o kit</a>
            <a href="#como">Como funciona</a>
            <a href="#duvidas">Perguntas frequentes</a>
            {Object.entries(info).map(([label, body]) => (
              <button key={label} onClick={() => show(body)}>
                {label}
              </button>
            ))}
          </div>
          <small>
            Os documentos disponibilizados possuem caráter recreativo,
            comemorativo e informativo, sem validade oficial. Não substituem
            registros governamentais ou documentos veterinários.
          </small>
        </div>
      </footer>
      <MobileBar />
      <dialog
        aria-label="Detalhes"
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button aria-label="Fechar" onClick={() => modal.current?.close()}>
          <X />
        </button>
        {typeof content === "string" ? (
          <p>{content}</p>
        ) : (
          <Document pet={content} />
        )}
      </dialog>
    </>
  );
}
