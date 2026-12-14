"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Download,
  Pencil,
  Printer,
  Heart,
  ChevronDown,
  Check,
  FolderHeart,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Document, IdentityBack, Photo, Paw } from "../../components/Documents";
import { docs } from "../../config/copy";
import { colors } from "../../config/site";
import { photoData, readKit, saveKit } from "../../lib/kit";
import type { Pet } from "../../lib/pet";

const blank: Pet = {
  name: "",
  family: "",
  species: "",
  color: "Verde",
  photo: "",
  x: 50,
  y: 50,
  zoom: 1,
  experience: "",
};
const fields = {
  name: ["Nome do pet", "Theo"],
  family: ["Sobrenome", "Pereira"],
  species: ["Espécie", "Cachorro"],
  sex: ["Sexo", ""],
  tutor: ["Nome do tutor", "Ana Pereira"],
  breed: ["Raça", "Sem raça definida"],
  size: ["Porte", ""],
  coat: ["Pelagem", "Caramelo"],
  birth: ["Nascimento", ""],
  date: ["Data de adoção", ""],
  city: ["Cidade e estado", "Curitiba, PR"],
  origin: ["Local de nascimento", "Curitiba, PR"],
  contact: ["Telefone com DDD", "(41) 99999-9999"],
  caregivers: ["Responsáveis", "Nome do tutor ou da família"],
  hour: ["Hora do nascimento", ""],
  category: ["Categoria", "Copiloto oficial"],
  skill: ["Habilidade", "Fiscal de janelas"],
  note: ["Anotações", "Ex. Retorno em agosto"],
  tagText: ["Mensagem da tag", "Me ajude a voltar"],
  familyText: [
    "Dedicatória",
    "Um lugar no sofá e no coração da família, para sempre.",
  ],
  job: ["Profissão", "Fiscal de geladeira"],
  salary: ["Salário", "4 petiscos por dia"],
  benefits: ["Benefícios", "Carinho ilimitado"],
  experience: ["Experiência", "Ex. 2 anos"],
};
type Key = keyof typeof fields;
const limits: Partial<Record<Key, number>> = {
  familyText: 95,
  note: 50,
  name: 30,
  family: 36,
  species: 16,
  coat: 18,
  tagText: 24,
};
const extras: Key[][] = [
  ["breed", "coat", "size", "origin", "city", "birth", "date", "contact"],
  ["caregivers", "date", "city"],
  ["birth", "hour", "origin", "breed", "coat"],
  ["category", "skill"],
  ["birth", "breed", "note"],
  ["contact", "tagText"],
  ["familyText", "date"],
  ["job", "salary", "benefits", "experience", "date"],
];
const required: Key[] = ["name", "family", "species", "sex", "tutor"];
const options: Partial<Record<Key, string[]>> = {
  sex: ["Macho", "Fêmea", "Não identificado"],
  size: ["Pequeno", "Médio", "Grande", "Gigante"],
};
const dateBR = (value?: string) => value?.split("-").reverse().join("/");
function Sheet({
  pet,
  index,
  thumbnail = false,
}: {
  pet: Pet;
  index: number;
  thumbnail?: boolean;
}) {
  const phone = pet.contact?.replace(/\D/g, "");
  const code = phone ? (
    <>
      <QRCodeSVG value={"tel:+55" + phone} marginSize={4} size={130} />
      Ligar para o tutor<small>{pet.contact}</small>
    </>
  ) : (
    <>
      <Paw />
      <b>Contato</b>
      <small>________________</small>
    </>
  );
  return (
    <>
      <Document
        index={index}
        pet={{ ...pet, date: dateBR(pet.date), birth: dateBR(pet.birth) }}
        code={code}
      />
      {index === 0 && !thumbnail && (
        <IdentityBack
          pet={{ ...pet, date: dateBR(pet.date), birth: dateBR(pet.birth) }}
        />
      )}
    </>
  );
}
export default function Kit() {
  const [pet, setPet] = useState<Pet>(blank);
  const [saved, setSaved] = useState<Pet>();
  const [view, show] = useState<"loading" | "form" | "grid" | number>(
    "loading",
  );
  const [busy, setBusy] = useState("");
  const [error, warn] = useState("");
  const [storage, storageWarning] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    readKit()
      .then((value) => {
        if (value) setPet({ ...blank, ...value });
        if (value?.id) {
          setSaved(value);
          show("grid");
        } else show("form");
      })
      .catch(() => {
        storageWarning(true);
        show("form");
      });
  }, []);
  function go(next: typeof view) {
    warn("");
    show(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function update(patch: Partial<Pet>) {
    setPet((prev) => ({ ...prev, ...patch }));
    warn("");
  }
  function back() {
    if (saved) setPet(saved);
    go("grid");
  }
  async function upload(photo?: File) {
    if (!photo) return;
    if (photo.size > 50 * 1024 * 1024 || photo.type === "image/svg+xml") {
      warn("Escolha uma foto válida de até 50 MB.");
      return;
    }
    setBusy("Preparando a foto do seu pet…");
    try {
      const { preparePhoto } = await import("../../lib/photo");
      update({
        photo: await photoData(await preparePhoto(photo)),
        zoom: 1,
        x: 50,
        y: 50,
      });
    } catch {
      warn("Não conseguimos abrir essa foto. Escolha outra imagem.");
    } finally {
      setBusy("");
    }
  }
  function field(key: Key) {
    const [title, placeholder] = fields[key];
    const isDate = key === "birth" || key === "date";
    const props = {
      name: key,
      value: pet[key] || "",
      required: required.includes(key),
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        update({ [key]: e.target.value }),
    };
    const choices = options[key];
    return (
      <label
        key={key}
        className={
          ["tutor", "note", "caregivers", "familyText", "contact"].includes(key)
            ? "wide"
            : ""
        }
      >
        {title}
        {props.required && <span> *</span>}
        {choices ? (
          <select {...props}>
            <option value="">Selecione</option>
            {choices.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ) : (
          <input
            {...props}
            type={
              isDate
                ? "date"
                : key === "hour"
                  ? "time"
                  : key === "contact"
                    ? "tel"
                    : "text"
            }
            list={key === "species" ? "animals" : undefined}
            placeholder={placeholder}
            maxLength={limits[key] ?? 32}
          />
        )}
        {key === "contact" && (
          <small>
            Opcional. Se preenchido, o número aparece no RG e no QR Code da tag.
          </small>
        )}
      </label>
    );
  }
  async function save() {
    if (!pet.photo) {
      warn("Escolha uma foto do pet.");
      return false;
    }
    if (required.some((k) => !pet[k]?.trim())) {
      warn("Preencha os campos com asterisco.");
      return false;
    }
    if (
      (pet.contact && !/^[\d ()-]+$/.test(pet.contact)) ||
      (pet.contact && !/^\d{10,11}$/.test(pet.contact.replace(/\D/g, "")))
    ) {
      document
        .querySelector<HTMLDetailsElement>(
          ".kit details:has(input[name=contact])",
        )
        ?.setAttribute("open", "");
      warn("Informe o telefone com DDD, sem o código do país.");
      return false;
    }
    const data = {
      ...pet,
      name: pet.name.trim(),
      family: pet.family.trim(),
      id: pet.id || "ATF " + crypto.randomUUID().slice(0, 8).toUpperCase(),
      issued: pet.issued || new Date().toLocaleDateString("pt-BR"),
    };
    setSaved(data);
    setPet(data);
    try {
      await saveKit(data);
      storageWarning(false);
    } catch {
      storageWarning(true);
    }
    return true;
  }
  async function download(index?: number) {
    if (!stage.current || busy) return;
    setBusy("Preparando PDF…");
    warn("");
    try {
      if (typeof view === "number" && !(await save())) return;
      const { downloadPDF } = await import("./pdf");
      await downloadPDF(stage.current, index, setBusy);
    } catch {
      warn(
        "Não conseguimos criar o PDF. Abra o documento e use Imprimir para salvar em PDF.",
      );
    } finally {
      setBusy("");
    }
  }
  const feedback = (
    <>
      {busy && <p role="status">{busy}</p>}
      {error && <p role="alert">{error}</p>}
    </>
  );
  const colorsRow = (
    <fieldset>
      <legend>Cor do RG</legend>
      <div className="options">
        {colors.map((c) => (
          <button
            key={c}
            type="button"
            className={c}
            aria-pressed={pet.color === c}
            onClick={() => update({ color: c })}
          >
            {c}
          </button>
        ))}
      </div>
    </fieldset>
  );
  const isForm = view === "form";
  const detail = typeof view === "number";
  if (view === "loading") return <main className="wrap">Abrindo seu kit…</main>;
  return (
    <main className="wrap" aria-busy={!!busy}>
      {storage && (
        <p role="alert">
          O navegador bloqueou o salvamento local. Baixe seus documentos antes
          de sair.
        </p>
      )}
      {view === "grid" ? (
        <>
          <section className="kitHeading">
            <Photo pet={pet} />
            <div>
              <span className="eyebrow">Meu kit • 8 documentos</span>
              <h1>
                {pet.name} {pet.family}
              </h1>
              <button disabled={!!busy} onClick={() => go("form")}>
                <Pencil size={15} /> Editar cadastro
              </button>
            </div>
            <button
              className="cta"
              disabled={!!busy}
              onClick={() => download()}
            >
              <Download size={19} />
              Baixar todos em PDF
            </button>
          </section>
          {feedback}
          <div className="kitGrid">
            {docs.map(({ label }, index) => (
              <article key={label}>
                <button
                  className="openSheet"
                  disabled={!!busy}
                  onClick={() => go(index)}
                >
                  <div className="sample">
                    <Sheet pet={pet} index={index} thumbnail />
                  </div>
                  <h2>{label}</h2>
                </button>
                <div>
                  <button disabled={!!busy} onClick={() => go(index)}>
                    Personalizar <ArrowRight size={15} />
                  </button>
                  <button disabled={!!busy} onClick={() => download(index)}>
                    <Download size={16} /> PDF
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <>
          {saved && (
            <button className="kitBack" disabled={!!busy} onClick={back}>
              <ArrowLeft size={17} /> Meus documentos
            </button>
          )}
          <div className="kitColumns">
            <section className="kitIntro">
              <span className="eyebrow">
                {isForm ? (
                  <Heart size={16} fill="currentColor" />
                ) : (
                  <FolderHeart size={17} />
                )}
                {isForm ? "Cadastro do pet" : "Personalizar documento"}
              </span>
              <h1>
                {isForm ? (
                  <>
                    Agora ele faz parte <em>da família!</em>
                  </>
                ) : (
                  docs[view].label
                )}
              </h1>
              <p>
                {isForm
                  ? "Cadastre seu pet uma vez para criar os 8 documentos. Depois, personalize cada um como quiser."
                  : "Confira como ficou. Os dados em comum são atualizados em todo o kit."}
              </p>
              <div className={"kitDisplay model" + (detail ? view : 0)}>
                {detail ? (
                  <Sheet pet={pet} index={view} />
                ) : (
                  <Document pet={pet} preview={!pet.id} />
                )}
              </div>
              {!pet.photo && <small>Foto de exemplo</small>}
            </section>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!busy && (await save())) go("grid");
              }}
            >
              {isForm ? (
                <>
                  <h2>Dados do pet</h2>
                  <div className="kitUpload">
                    {pet.photo ? <Photo pet={pet} /> : <Paw />}
                    <div>
                      <button
                        type="button"
                        disabled={!!busy}
                        onClick={() => file.current?.click()}
                      >
                        <Camera size={17} />
                        {pet.photo ? "Trocar foto" : "Escolher foto *"}
                      </button>
                      <small>Da câmera ou da galeria</small>
                    </div>
                    <input
                      ref={file}
                      hidden
                      type="file"
                      accept="image/*,.heic,.heif"
                      onChange={(e) => {
                        upload(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </div>
                  {pet.photo && (
                    <details>
                      <summary>Ajustar foto do RG</summary>
                      <div className="adjust">
                        {(["zoom", "y", "x"] as const).map((k, i) => (
                          <label key={k}>
                            {["Zoom", "Horizontal", "Vertical"][i]}
                            <input
                              type="range"
                              min={i ? 0 : 1}
                              max={i ? 100 : 4}
                              step={i ? 1 : 0.01}
                              value={k === "x" ? 100 - pet.x : pet[k]}
                              onChange={(e) =>
                                update({
                                  [k]:
                                    k === "x"
                                      ? 100 - e.target.valueAsNumber
                                      : e.target.valueAsNumber,
                                })
                              }
                            />
                          </label>
                        ))}
                      </div>
                    </details>
                  )}
                  {required.map(field)}
                  <datalist id="animals">
                    <option>Cachorro</option>
                    <option>Gato</option>
                    <option>Coelho</option>
                    <option>Ave</option>
                  </datalist>
                  <details>
                    <summary>
                      Mais informações (opcional) <ChevronDown size={17} />
                    </summary>
                    <div className="kitFields">{extras[0].map(field)}</div>
                  </details>
                </>
              ) : (
                <>
                  <h2>Personalizar</h2>
                  {view === 0 && colorsRow}
                  {extras[view].map(field)}
                  {view === 4 && (
                    <small>
                      Use as linhas impressas para registrar vacinas, reforços e
                      vermífugos.
                    </small>
                  )}
                  {view === 5 && !pet.contact && (
                    <small>
                      Sem telefone, a tag terá espaço para preencher o contato à
                      mão.
                    </small>
                  )}
                </>
              )}
              {feedback}
              <button disabled={!!busy} className="cta">
                {isForm && !saved ? (
                  <>
                    <Paw />
                    Gerar documentos do meu pet
                  </>
                ) : (
                  <>
                    <Check size={18} />
                    Salvar alterações
                  </>
                )}
              </button>
              {detail && (
                <div className="kitActions">
                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => download(view)}
                  >
                    <Download size={17} />
                    Baixar PDF
                  </button>
                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={async () => {
                      if (await save()) window.print();
                    }}
                  >
                    <Printer size={17} />
                    Imprimir
                  </button>
                </div>
              )}
            </form>
          </div>
        </>
      )}
      <p className="kitFoot">
        Os dados ficam salvos somente neste navegador, neste aparelho.
      </p>
      {saved && (
        <div className="kitStage" ref={stage} aria-hidden="true">
          {docs.map(({ label }, i) => (
            <div key={label} data-sheet={i}>
              <Sheet pet={pet} index={i} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
