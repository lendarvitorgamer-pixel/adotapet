import { LockKeyhole } from "lucide-react";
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
export function Logo({ href = "#inicio" }: { href?: string }) {
  return (
    <a href={href} className="logo">
      <span>
        <Paw />
        <Heart fill="currentColor" />
      </span>
      {brand}
    </a>
  );
}
type Props = { pet: Pet; code?: React.ReactNode };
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
export function IdentityBack({
  pet: p,
  locked = false,
}: Props & { locked?: boolean }) {
  const rows: [string, string | undefined][] = [
    ["Tutor", p.tutor],
    ["Espécie", p.species],
    ["Raça", p.breed],
    ["Sexo", p.sex],
    ["Nascimento", p.birth],
    ["Pelagem", p.coat],
    ["Cidade e estado", p.city],
    ["Porte", p.size],
    ["Naturalidade", p.origin],
    ["Adoção", p.date],
    ["Contato autorizado", p.contact],
    ["Emissão", p.issued],
  ];
  return (
    <Paper>
      <div className={"rg back " + p.color + (locked ? " locked" : "")}>
        <div className="strip">{brand}</div>
        <div className="rgName">
          <span>Nome completo</span>
          <strong>{full(p)}</strong>
        </div>
        <dl>
          {rows.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>
                {locked ? (
                  <span className="placeholderLine" />
                ) : (
                  value || "Não informado"
                )}
              </dd>
            </div>
          ))}
        </dl>
        {locked && (
          <div className="veil">
            <b>
              <LockKeyhole /> Complete os dados após a compra
            </b>
            <span>Raça, nascimento, nome do tutor e muito mais.</span>
          </div>
        )}
        <div className="strip">
          {locked ? "Modelo do verso" : "Lei de muito amor"}
        </div>
      </div>
    </Paper>
  );
}
function Identity({ pet: p }: Props) {
  const signature = full(p);
  return (
    <div className={"rg " + p.color}>
      <div className="strip">Carteira de identidade animal</div>
      <div className="rgBrand">
        <Paw />
        {brand}
        <span>{p.id || "PRÉVIA"}</span>
      </div>
      <div className="proof">
        <div className="rgPhoto">
          <Photo pet={p} />
        </div>
        <div className="ink">
          <img src="/impressao.webp" alt="Impressão simbólica de patinha" />
          <span>Pata direita</span>
        </div>
      </div>
      <div
        className="autograph"
        style={{
          fontSize:
            Math.min(8.6, Math.max(3.25, 135 / signature.length)) + "cqw",
        }}
      >
        {signature}
      </div>
      <span className="caption">Assinatura do titular</span>
      <div className="strip">RG Pet</div>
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
      <strong className="sign">
        {p.caregivers || p.tutor || "Assinatura da família"}
      </strong>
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
          ["Nascimento", [p.birth, p.hour].filter(Boolean).join(" • ")],
          ["Local", p.origin || p.city],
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
  const name = full(p);
  const category = p.category?.trim() || "Copiloto oficial";
  const skill = p.skill?.trim() || "Fiscal de janelas";
  return (
    <div className="driver">
      <div className="licenseTitle">
        <span>
          <Paw />
        </span>
        <div>
          {brand}
          <strong>Carteira de Habilitação Pet</strong>
        </div>
        <b>
          CNH <em>PET</em>
        </b>
      </div>
      <div className="licenseBody">
        <Photo pet={p} />
        <div className="licenseName">
          <span>Nome do condutor</span>
          <strong
            style={{
              fontSize: Math.min(4.35, Math.max(2.1, 87 / name.length)) + "cqw",
            }}
          >
            {name}
          </strong>
        </div>
        <div className="licenseId">
          <span>Nº de registro</span>
          <strong>{p.id || "OP • PRÉVIA"}</strong>
        </div>
        <div>
          <span>Emissão</span>
          <strong>{p.issued || "—"}</strong>
        </div>
        <div className="licenseCategory">
          <span>Categoria</span>
          <strong
            style={{ fontSize: Math.min(3.06, 71 / category.length) + "cqw" }}
          >
            {category.length <= 22 && <Car />}
            {category}
          </strong>
        </div>
        <div>
          <span>Validade</span>
          <strong>Até o fim dos petiscos</strong>
        </div>
        <div className="licenseSkill">
          <span>Habilidade</span>
          <strong
            style={{ fontSize: Math.min(3.06, 78 / skill.length) + "cqw" }}
          >
            {skill}
          </strong>
        </div>
      </div>
      <div className="licenseBase">
        <div className="licenseSignature">
          <b style={{ fontSize: Math.min(5.7, 95 / name.length) + "cqw" }}>
            {name}
          </b>
          Assinatura do condutor
        </div>
        <div className="licenseClub">
          <Paw /> Clube de passeio
        </div>
      </div>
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
        <div className="notes">{p.note}</div>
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
function Tag({ pet: p, code }: Props) {
  return (
    <div className="tags">
      <section>
        <Paw />
        <b>{p.name}</b>
        <small>{p.tagText || "Me ajude a voltar"}</small>
      </section>
      <section>
        {code ?? (
          <>
            <QrCode />
            Leia para contato<small>QR demonstrativo</small>
          </>
        )}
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
        <p>
          {p.familyText || (
            <>
              Um lugar no sofá e no coração da família {p.family}, para sempre.
            </>
          )}
        </p>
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
              p.job ||
                (p.species === "Gato"
                  ? "Inspetor de caixas"
                  : "Fiscal de geladeira"),
            ],
            ["Admissão", p.date],
            ["Salário", p.salary || "4 petiscos por dia"],
            ["Benefícios", p.benefits || "Carinho ilimitado"],
            ["Jornada", "Entre duas sonecas"],
            ["Experiência", p.experience ?? "3 anos"],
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
function Paper({
  children,
  index,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  return (
    <div className={index === undefined ? "paper" : "paper d" + index}>
      <div className="paperContent">{children}</div>
    </div>
  );
}

export function Document({
  index = 0,
  pet = theo,
  preview = false,
  code,
}: {
  index?: number;
  pet?: Pet;
  preview?: boolean;
  code?: React.ReactNode;
}) {
  const Model = models[index];
  return (
    <Paper index={index}>
      <Model pet={pet} code={code} />
      {preview && (
        <span className="watermark" aria-hidden="true">
          <span>PRÉVIA</span>
          <span>PRÉVIA</span>
          <span>PRÉVIA</span>
        </span>
      )}
    </Paper>
  );
}
export function Bundle({ pet }: { pet?: Pet }) {
  if (!pet) {
    return (
      <div className="bundle">
        <img
          className="bundleImage"
          src="/kit-theo.webp"
          alt="Kit de Theo Pereira com RG, certidão de adoção e seis bônus"
          width={1152}
          height={896}
          fetchPriority="high"
        />
      </div>
    );
  }
  return (
    <div className="bundle" aria-label="RG, certidão e seis bônus">
      <Document index={2} pet={pet} />
      <Document index={6} pet={pet} />
      <Document index={7} pet={pet} />
      <Document index={3} pet={pet} />
      <Document index={1} pet={pet} />
      <Document index={4} pet={pet} />
      <Document index={5} pet={pet} />
      <Document pet={pet} preview={!pet.id} />
    </div>
  );
}
