import {
  Heart,
  PawPrint,
  QrCode,
  Car,
  BriefcaseBusiness,
  Cross,
} from "lucide-react";
import { theo, type Pet } from "../lib/pet";
import { brand } from "../config/site";

export function Paw() {
  return (
    <svg
      viewBox="0 0 52 46"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden
    >
      <ellipse cx="7" cy="18" rx="5.4" ry="7" transform="rotate(-29 7 18)" />
      <ellipse cx="18" cy="8" rx="5.6" ry="8" transform="rotate(-12 18 8)" />
      <ellipse cx="33" cy="8" rx="5.6" ry="8" transform="rotate(12 33 8)" />
      <ellipse cx="45" cy="18" rx="5.4" ry="7" transform="rotate(29 45 18)" />
      <path d="M26 45C22 45 10 36 11 29C12 21 20 18 26 23C32 18 40 21 41 29C42 36 30 45 26 45" />
    </svg>
  );
}
export function Photo({ pet }: { pet: Pet }) {
  const pos = pet.x + "% " + pet.y + "%";
  return (
    <span className="portrait">
      <img
        loading="lazy"
        src={pet.photo || theo.photo}
        alt={pet.name || "Pet de exemplo"}
        style={{
          objectPosition: pos,
          transformOrigin: pos,
          transform: "scale(" + pet.zoom + ")",
        }}
      />
    </span>
  );
}
export function Document({
  index = 1,
  pet = theo,
  preview = false,
}: {
  index?: number;
  pet?: Pet;
  preview?: boolean;
}) {
  const full = [pet.name, pet.family].join(" ").trim() || "Seu pet";
  const name = (
    <strong
      className="signature"
      style={{
        fontSize:
          Math.min(
            index === 1 ? 6.6 : 9,
            Math.max(3, (index === 1 ? 94 : 154) / full.length),
          ) + "cqw",
      }}
    >
      {full}
    </strong>
  );
  const corners = [0, 1, 2, 3].map((i) => (
    <span key={i} className={"corner c" + i}>
      <Paw />
    </span>
  ));
  const certificate = [0, 3, 6].includes(index);
  return (
    <div className={"paper paper" + index + " " + pet.color}>
      {certificate ? (
        <div className="certificate">
          {corners}
          <div className="seal">
            <Paw />
          </div>
          <b className="flex items-center justify-center gap-1">
            <Paw />
            {brand}
          </b>
          <h4>
            {index === 0
              ? "Certidão de Adoção"
              : index === 3
                ? "Certidão de Nascimento"
                : "Membro da Família"}
          </h4>
          <div className="ribbon">
            <Paw />
          </div>
          {index === 0 ? (
            <p style={full.length > 28 ? { fontSize: "3.5cqw" } : undefined}>
              Celebramos o dia em que {full} chegou à nossa casa e passou a
              fazer parte da nossa família.
            </p>
          ) : index === 3 ? (
            <p>
              Nascimento • {pet.birth || "__________"}
              <br />
              {pet.features || pet.species}
              <br />
              Responsáveis • Família {pet.family}
            </p>
          ) : (
            <>
              <Photo pet={pet} />
              <p>O melhor lugar do sofá é seu!</p>
            </>
          )}
          {name}
          <div className="flourish">
            ﹏ <Paw /> ﹏
          </div>
          <small>
            {index === 0 && pet.date ? pet.date + " • " : ""}Uso comemorativo
          </small>
        </div>
      ) : index === 5 ? (
        <div className="tag">
          <i />
          {name}
          <QrCode />
          <b>Identificação pet</b>
          <small>QR demonstrativo</small>
        </div>
      ) : (
        <div className="identity">
          {corners}
          <h4>
            <Paw />
            {
              [
                "",
                "RG PET",
                "CNH PET",
                "",
                "Vacinação",
                "",
                "",
                "Trabalho Pet",
              ][index]
            }
            <Paw />
          </h4>
          <div className="details">
            <Photo pet={pet} />
            <div className="fields">
              Nome{name}
              {index === 1 ? (
                <>
                  <span>
                    Espécie
                    <b>
                      {pet.species === "Cachorro"
                        ? "Canina"
                        : pet.species === "Gato"
                          ? "Felina"
                          : "Outra"}
                    </b>
                  </span>
                  <span>
                    Raça<b>{pet.breed || "—"}</b>
                  </span>
                  <span>
                    Data de adoção<b>{pet.date || "—"}</b>
                  </span>
                </>
              ) : index === 2 ? (
                <>
                  <span>
                    Categoria<b>Copiloto oficial da família</b>
                  </span>
                  <span>
                    Habilidade<b>Fiscal de janelas</b>
                  </span>
                </>
              ) : index === 4 ? (
                <>
                  <span>
                    Vacina / vermífugo<b>________________</b>
                  </span>
                  <span>
                    Data e observações<b>___ / ___ / ___</b>
                  </span>
                </>
              ) : (
                <>
                  <span>
                    Cargo<b>Fiscal de geladeira</b>
                  </span>
                  <span>
                    Experiência<b>3 anos</b>
                  </span>
                  <span>
                    Salário<b>4 petiscos por dia</b>
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="stamp">
            {index === 1 ? (
              <Paw />
            ) : index === 2 ? (
              <Car />
            ) : index === 4 ? (
              <Cross />
            ) : (
              <BriefcaseBusiness />
            )}
          </div>
          {preview && <span className="watermark">PRÉVIA</span>}
          <small>Uso recreativo</small>
        </div>
      )}
    </div>
  );
}
export function Logo() {
  return (
    <a href="#inicio" className="logo">
      <span>
        <Paw />
        <Heart fill="currentColor" />
      </span>
      {brand}
    </a>
  );
}
