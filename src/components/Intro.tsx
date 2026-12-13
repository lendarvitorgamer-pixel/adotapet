import { Copy, Eye, Printer, LockKeyhole, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo, Document, Paw } from "./Documents";
import { story } from "../config/copy";
import { links, price, action } from "../config/site";
import { track } from "../lib/analytics";
export function CTA({
  children,
  href = "#criar",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a className="cta" href={href}>
      <Paw />
      {children}
    </a>
  );
}
export function Hearts() {
  return (
    <svg
      aria-hidden
      className="hearts"
      viewBox="0 0 64 80"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="5"
    >
      <path d="M32 73C-17 23 10-5 27 40C37-4 67-8 54 24Q50 35 32 73Z" />
    </svg>
  );
}
export function Intro() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header
        id="inicio"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <Logo />
        <button
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {links.map(([label, url]) => (
            <a key={url} href={url} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <section className="hero">
        <div className="headline">
          <Hearts />
          <h1>
            Você lembra do dia
            <br />
            em que ele ganhou
            <br />
            <em>
              uma família?
              <svg viewBox="0 0 320 26" aria-hidden>
                <path
                  d="M3 22Q159 -5 317 13Q318 15 316 17Q169 2 4 26Z"
                  fill="currentColor"
                />
              </svg>
            </em>
          </h1>
          <p>
            Crie o RG e a certidão de adoção com a foto do seu pet e o sobrenome
            da sua família.
          </p>
        </div>
        <div className="scene">
          <svg
            className="blob"
            viewBox="0 0 700 625"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              fill="#d4e4c9"
              d="M0 570C-1 368 134 458 121 260C108 95 515 -84 537 56C544 179 687 106 695 282S640 399 700 592L0 625Z"
            />
          </svg>
          <img
            className="theo"
            fetchPriority="high"
            src="/theo.webp"
            alt="Theo, vira-lata caramelo com bandana verde"
          />
          <i className="rays" />
          <Hearts />
          <Hearts />
          <div className="desk" />
          <div className="heroCert">
            <Document index={0} />
          </div>
          <div className="heroRG">
            <Document />
          </div>
        </div>
        <div className="buy">
          <div>
            Kit completo por<strong>{price}</strong>
          </div>
          <a
            className="cta"
            href="#criar"
            onClick={() => track("HeroCTAClick")}
          >
            <Paw />
            <span className="desktop">{action}</span>
            <span className="mobile">Criar meu kit</span>
          </a>
          <small>
            <LockKeyhole size="1em" />
            Pagamento único • Entrega digital
          </small>
        </div>
      </section>
    </>
  );
}
export function Benefits() {
  return (
    <div className="benefits">
      <div className="wrap">
        <span>
          <Copy />8 documentos
        </span>
        <span>
          <Eye />
          Prévia grátis
        </span>
        <span>
          <Printer />
          Imprima em casa
        </span>
      </div>
    </div>
  );
}
export function Story() {
  return (
    <section className="wrap duo story">
      <h2>
        Como ele chegou
        <br /> à sua vida?
      </h2>
      <div className="photos">
        {["puppy", "home"].map((src, i) => (
          <figure key={src}>
            <img
              loading="lazy"
              src={"/" + src + ".webp"}
              alt={i ? "Theo com sua tutora" : "Theo filhote"}
            />
            <figcaption>{i ? "Hoje em casa" : "Quando chegou"}</figcaption>
          </figure>
        ))}
        <Hearts />
      </div>
      <div>
        {story.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <div className="script">Foi naquele dia que tudo mudou. ♡</div>
        <CTA>Quero fazer a certidão do meu pet</CTA>
      </div>
    </section>
  );
}
