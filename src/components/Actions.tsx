"use client";
import { useState, useRef, useEffect, createContext, useContext } from "react";
import dynamic from "next/dynamic";
import { Menu, X, ArrowRight, ZoomIn } from "lucide-react";
import { checkout } from "../lib/checkout";
import { track } from "../lib/analytics";
import { theo, type Pet } from "../lib/pet";
import { action, price } from "../config/site";
import { Bundle, Document, IdentityBack } from "./Documents";
const Editor = dynamic(() => import("./Generator").then((m) => m.Generator), {
  loading: () => <p role="status">Abrindo a prévia…</p>,
});
const Order = createContext<{
  pet: Pet | null;
  save: (p: Pet | null) => void;
  buy: () => void;
}>({ pet: null, save: () => {}, buy: () => {} });
export function Shop({ children }: { children: React.ReactNode }) {
  const [pet, save] = useState<Pet | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [visible, set] = useState(false);
  const [notice, show] = useState({ title: "", message: "" });
  function buy() {
    show(checkout(pet));
    modal.current?.showModal();
  }
  useEffect(() => {
    track("PageView");
    const hero = document.querySelector(".hero")!;
    const targets = [
      hero,
      ...document.querySelectorAll("main .cta,#criar,body>footer"),
    ];
    const observer = new IntersectionObserver(
      () => {
        set(
          hero.getBoundingClientRect().bottom <= 2 &&
            !targets.some((el) => {
              const box = el.getBoundingClientRect();
              return box.bottom > 2 && box.top < innerHeight;
            }),
        );
      },
      { rootMargin: "-2px 0px 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    const views = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          track(e.target.id === "kit" ? "ViewContent" : "OfferViewed");
          views.unobserve(e.target);
        }
    });
    document
      .querySelectorAll("#kit,#oferta")
      .forEach((el) => views.observe(el));
    return () => {
      observer.disconnect();
      views.disconnect();
    };
  }, []);
  return (
    <Order.Provider value={{ pet, save, buy }}>
      {children}
      <aside inert={!visible} className={visible ? "active" : ""}>
        <div>
          Kit completo<b>{price}</b>
        </div>
        <button className="cta" onClick={buy}>
          Quero meu kit
        </button>
      </aside>
      <dialog ref={modal} aria-label="Pedido">
        <Close />
        <h3>{notice.title}</h3>
        <p>{notice.message}</p>
        <a href="#criar" onClick={() => modal.current?.close()}>
          Ver prévia gratuita
        </a>
      </dialog>
    </Order.Provider>
  );
}
function Close() {
  return (
    <button
      className="close"
      aria-label="Fechar"
      onClick={(e) => e.currentTarget.closest("dialog")?.close()}
    >
      <X />
    </button>
  );
}
export function Expand({
  label,
  children,
  extra,
}: {
  label: string;
  children: React.ReactNode;
  extra?: React.ReactNode;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button aria-label={label} onClick={() => modal.current?.showModal()}>
        {label.startsWith("Ampliar") && <ZoomIn />}
        <div aria-hidden="true" className="contents">
          {children}
        </div>
      </button>
      <dialog ref={modal} aria-label={label}>
        <Close />
        {children}
        {extra}
      </dialog>
    </>
  );
}
export function Buy({
  hero = false,
  label,
}: {
  hero?: boolean;
  label?: string;
}) {
  const { buy } = useContext(Order);
  return (
    <button
      className="cta"
      onClick={() => {
        if (hero) track("HeroCTAClick");
        buy();
      }}
    >
      {label || action}
      <ArrowRight size={18} />
    </button>
  );
}
export function Offer({ children }: { children: React.ReactNode }) {
  const { pet } = useContext(Order);
  return (
    <section id="oferta">
      <div className="wrap split">
        <Bundle pet={pet || undefined} />
        <div>
          <h2>
            {pet
              ? "Os documentos de " +
                pet.name +
                " " +
                pet.family +
                " estão quase prontos!"
              : "Seu pet com o sobrenome da família"}
          </h2>
          {children}
          <Buy label={pet ? "Liberar meu kit por " + price : action} />
          <small>Pagamento único</small>
        </div>
      </div>
    </section>
  );
}
export function Preview() {
  const { save, pet } = useContext(Order);
  const [ready, set] = useState(false);
  const editor = useRef<HTMLDialogElement>(null);
  function open() {
    set(true);
    editor.current?.showModal();
  }
  useEffect(() => {
    function follow() {
      if (location.hash === "#criar") open();
    }
    function handleLink(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest('a[href="#criar"]')
      ) {
        event.preventDefault();
        open();
      }
    }
    follow();
    document.addEventListener("click", handleLink);
    window.addEventListener("hashchange", follow);
    return () => {
      document.removeEventListener("click", handleLink);
      window.removeEventListener("hashchange", follow);
    };
  }, []);
  return (
    <section id="criar">
      <div className="wrap split">
        <div className="samples" aria-hidden="true">
          <IdentityBack pet={theo} />
          <Document pet={theo} />
        </div>
        <div>
          <h2>Como ficaria o RG do seu pet?</h2>
          <p>Experimente com a foto dele e o sobrenome da sua família.</p>
          <button className="cta" onClick={open}>
            {pet ? "Rever meu RG" : "Criar prévia grátis"}{" "}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <dialog
        ref={editor}
        aria-label="Prévia gratuita do RG"
        className="editor"
        onClose={() => {
          if (location.hash === "#criar")
            history.replaceState(
              history.state,
              "",
              location.pathname + location.search,
            );
        }}
      >
        <Close />
        {ready && <Editor save={save} />}
      </dialog>
    </section>
  );
}
export function MenuLinks({ links }: { links: string[][] }) {
  const [open, set] = useState(false);
  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <button aria-label="Menu" aria-expanded={open} onClick={() => set(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "open" : ""}>
        {links.map(([name, url]) => (
          <a key={url} href={url} onClick={() => set(false)}>
            {name}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function GalleryRail({ children }: { children: React.ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(rail.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={rail} className="rail">
      {visible && children}
    </div>
  );
}
