import { Heart, QrCode, Car, BriefcaseBusiness, Cross } from "lucide-react";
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
type Props = { pet: Pet };
const full = (p: Pet) => [p.name, p.family].join(" ").trim() || "Seu pet";
function Fields({ rows }: { rows: [string, string | undefined][] }) {
  return (
    <dl>
      {rows.map(
        ([label, value]) =>
          value?.trim() && (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
export function IdentityBack({ pet: p }: Props) {
  return (
    <div className="paper">
      <div className="rg back">
        <b>Registro de companhia</b>
        <Fields
          rows={[
            ["Tutor", p.tutor],
            ["Cidade", p.city],
            ["Pelagem", p.coat],
            ["Identificação", p.id],
          ]}
        />
        <Paw />
        <small>Documento pet recreativo • Sem validade oficial</small>
      </div>
    </div>
  );
}
function Identity({ pet: p }: Props) {
  return (
    <div className={"rg " + p.color}>
      <header>
        <Paw />
        RG PET <span>Identidade animal</span>
      </header>
      <section>
        <Photo pet={p} />
        <div>
          <span className="fieldName">Nome completo</span>
          <b style={{ fontSize: (full(p).length > 26 ? 3.6 : 5.3) + "cqw" }}>
            {full(p)}
          </b>
          <Fields
            rows={[
              [
                "Espécie",
                p.species === "Gato"
                  ? "Felina"
                  : p.species === "Cachorro"
                    ? "Canina"
                    : p.species,
              ],
              ["Sexo", p.sex],
              ["Raça", p.breed],
              ["Nascimento", p.birth],
              ["Adoção", p.date],
            ]}
          />
        </div>
      </section>
      <footer>
        {p.id || brand}
        <Paw />
        <small>Sem validade oficial</small>
      </footer>
    </div>
  );
}
function Adoption({ pet: p }: Props) {
  return (
    <div className="adoption">
      <div className="medal">
        <Paw />
      </div>
      <strong>{brand}</strong>
      <div className="documentTitle">
        Certidão de
        <br />
        Adoção
      </div>
      <i>❧</i>
      <p>Celebramos o dia em que</p>
      <b>{full(p)}</b>
      <p>chegou à nossa casa e passou a fazer parte da nossa família.</p>
      <em>Que nunca falte colo por aqui.</em>
      <span>{[p.city, p.date].filter(Boolean).join(" • ")}</span>
      <strong className="sign">{p.tutor || "Assinatura da família"}</strong>
      <small>Certidão comemorativa</small>
    </div>
  );
}
function Birth({ pet: p }: Props) {
  return (
    <div className="birth">
      <Paw />
      <div className="documentTitle">Certidão de nascimento</div>
      <Photo pet={p} />
      <b>{full(p)}</b>
      <Fields
        rows={[
          ["Nascimento", p.birth],
          ["Local", p.city],
          ["Espécie", p.species],
          ["Sexo", p.sex],
          ["Raça", p.breed],
          ["Pelagem", p.coat],
          ["Responsável", p.tutor],
        ]}
      />
      <div className="sign">Assinatura do responsável</div>
    </div>
  );
}
function Driver({ pet: p }: Props) {
  return (
    <div className="driver">
      <header>
        <Car />
        CNH PET <span>Clube de passeio</span>
      </header>
      <section>
        <div>
          <b>{full(p)}</b>
          <Fields
            rows={[
              ["Categoria", "Copiloto oficial"],
              ["Habilidade", "Fiscal de janelas"],
              ["Emissão", p.date],
              ["Validade", "Até o fim dos petiscos"],
            ]}
          />
        </div>
        <Photo pet={p} />
      </section>
      <footer>{p.id || brand} • Habilitação recreativa</footer>
    </div>
  );
}
function Table({ title, columns }: { title: string; columns: string }) {
  return (
    <div className="records">
      <b>{title}</b>
      <div>
        {columns.split("|").map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </div>
  );
}
function Vaccines({ pet: p }: Props) {
  return (
    <div className="vaccines">
      <section>
        <div className="documentTitle">Identificação</div>
        <Fields
          rows={[
            ["Nome", full(p)],
            ["Espécie", p.species],
            ["Raça", p.breed],
            ["Sexo", p.sex],
            ["Nascimento", p.birth],
            ["Tutor", p.tutor],
          ]}
        />
        <small>
          Material complementar de organização. Não substitui a documentação
          emitida pelo médico-veterinário.
        </small>
      </section>
      <section>
        <Table title="Vacinas" columns="Vacina|Data|Reforço|Obs." />
        <Table title="Vermífugos" columns="Produto|Data|Próxima" />
        <b>Antipulgas • Consultas • Notas</b>
        <div className="notes" />
      </section>
      <section>
        <Cross />
        <div className="documentTitle">Carteirinha de vacinação</div>
        <Photo pet={p} />
        <b>{full(p)}</b>
      </section>
    </div>
  );
}
function Tag({ pet: p }: Props) {
  return (
    <div className="tags">
      <section>
        <Paw />
        <b>{p.name}</b>
        <small>Me ajude a voltar</small>
      </section>
      <section>
        <QrCode />
        Leia para contato<small>QR demonstrativo</small>
      </section>
    </div>
  );
}
function Diploma({ pet: p }: Props) {
  return (
    <div className="family">
      <Photo pet={p} />
      <div>
        <div className="documentTitle">Membro da família</div>
        <b>{full(p)}</b>
        <p>Um lugar no sofá e no coração da família {p.family}, para sempre.</p>
        <div className="sign">
          {p.date} <Paw />
        </div>
      </div>
    </div>
  );
}
function Work({ pet: p }: Props) {
  return (
    <div className="work">
      <section>
        <BriefcaseBusiness />
        <div className="documentTitle">Carteira de trabalho</div>
        <Photo pet={p} />
        <b>{full(p)}</b>
      </section>
      <section>
        <div className="documentTitle">Contrato de carinho</div>
        <Fields
          rows={[
            ["Empresa", "Família " + p.family],
            [
              "Função",
              p.species === "Gato"
                ? "Inspetor de caixas"
                : "Fiscal de geladeira",
            ],
            ["Admissão", p.date],
            ["Salário", "4 petiscos por dia"],
            ["Benefícios", "Carinho ilimitado"],
            ["Jornada", "Entre duas sonecas"],
            ["Experiência", "3 anos"],
          ]}
        />
      </section>
    </div>
  );
}
const models = [
  Identity,
  Adoption,
  Birth,
  Driver,
  Vaccines,
  Tag,
  Diploma,
  Work,
];
export function Document({
  index = 0,
  pet = theo,
  preview = false,
}: {
  index?: number;
  pet?: Pet;
  preview?: boolean;
}) {
  const Model = models[index];
  return (
    <div className={"paper d" + index}>
      <Model pet={pet} />
      {preview && <span className="watermark">PRÉVIA</span>}
    </div>
  );
}
export function Bundle({ pet = theo }: { pet?: Pet }) {
  return (
    <div className="bundle" aria-label="RG, certidão e seis bônus">
      <Document index={2} pet={pet} />
      <Document index={6} pet={pet} />
      <Document index={7} pet={pet} />
      <Document index={3} pet={pet} />
      <Document index={1} pet={pet} />
      <Document index={4} pet={pet} />
      <Document index={5} pet={pet} />
      <Document pet={pet} />
    </div>
  );
}
