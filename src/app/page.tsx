import Script from "next/script";
import { Shop, Preview } from "../components/Actions";
import { Intro } from "../components/Intro";
import { Gallery, Showcase, Steps, Pricing } from "../components/Showcase";
import { Logo } from "../components/Documents";
import { faq } from "../config/copy";
import { checkoutUrl, info, links } from "../config/site";
export default function Page() {
  return (
    <Shop>
      <Script id="utmify-pixel">
        {`(() => {
          window.pixelId = "6b24b17a45d407a06acfe2a7";
          const script = document.createElement("script");
          script.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
          script.async = true;
          script.defer = true;
          document.head.appendChild(script);
        })();`}
      </Script>
      <Script
        src="https://cdn.utmify.com.br/scripts/utms/latest.js"
        data-utmify-prevent-xcod-sck=""
        data-utmify-prevent-subids=""
        data-utmify-ignore-classes="pet-preview"
      />
      {/* A UTMify decora links, enquanto os botões salvam a prévia antes de navegar. */}
      <a hidden id="checkout-link" href={checkoutUrl}>
        Checkout
      </a>
      <main>
        <Intro />
        <Showcase />
        <Gallery />
        <Preview />
        <Steps />
        <Pricing />
        <section id="duvidas" className="section wrap">
          <h2>Ficou alguma dúvida?</h2>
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
            informativo. Não substituem registros governamentais ou documentação
            veterinária.
          </small>
        </div>
      </footer>
    </Shop>
  );
}
