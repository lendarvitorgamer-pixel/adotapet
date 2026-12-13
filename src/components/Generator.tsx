import { useRef, useState } from "react";
import { Camera, Upload } from "lucide-react";
import { colors, species, price } from "../config/site";
import { type Pet } from "../lib/pet";
import { track } from "../lib/analytics";
import { Document, Paw } from "./Documents";
import { Buy } from "./Actions";

export function Options({
  items = colors,
  value,
  change,
}: {
  items?: string[];
  value: string;
  change: (v: string) => void;
}) {
  return (
    <div className="options">
      {items.map((item) => (
        <button
          type="button"
          key={item}
          className={item}
          onClick={() => change(item)}
          aria-pressed={value === item}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export function Generator({ save }: { save: (pet: Pet | null) => void }) {
  const [pet, setPet] = useState<Pet>({
    name: "",
    family: "",
    species: species[0],
    photo: "",
    color: colors[0],
    x: 50,
    y: 50,
    zoom: 1,
  });
  const [done, finish] = useState(false);
  const [error, warn] = useState("");
  const [busy, loading] = useState(false);
  const started = useRef(false);
  const result = useRef<HTMLDivElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  function update(patch: Partial<Pet>) {
    if (!started.current) {
      track("PreviewStarted");
      started.current = true;
    }
    setPet((current) => ({ ...current, ...patch }));
    save(null);
    warn("");
  }
  async function upload(input: HTMLInputElement) {
    const selected = input.files?.[0];
    if (!selected) return;
    input.value = "";
    if (
      !selected.type.startsWith("image/") ||
      selected.type === "image/svg+xml" ||
      selected.size > 10 * 1024 * 1024
    ) {
      warn("Escolha uma foto válida de até 10 MB.");
      return;
    }
    const url = URL.createObjectURL(selected);
    loading(true);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (pet.photo) URL.revokeObjectURL(pet.photo);
      update({ photo: url, x: 50, y: 50, zoom: 1 });
      track("PetPhotoSelected");
    } catch {
      URL.revokeObjectURL(url);
      warn("Não foi possível abrir a foto. Tente JPG, PNG ou WebP.");
    } finally {
      loading(false);
    }
  }
  return (
    <div className={"builder duo " + (done ? "done" : "")}>
      <form
        hidden={done}
        onSubmit={(e) => {
          e.preventDefault();
          if (!pet.name.trim() || !pet.family.trim() || !pet.photo) {
            warn("Preencha o nome, o sobrenome e escolha uma foto.");
            return;
          }
          const clean = {
            ...pet,
            name: pet.name.trim(),
            family: pet.family.trim(),
          };
          setPet(clean);
          save(clean);
          finish(true);
          track("PreviewGenerated");
          requestAnimationFrame(() => {
            result.current?.focus();
            result.current?.scrollIntoView({ block: "center" });
          });
        }}
      >
        <fieldset>
          <legend>Quem vamos conhecer hoje?</legend>
          <Options
            items={species}
            value={pet.species}
            change={(species) => update({ species })}
          />
        </fieldset>
        <label>
          Como ele se chama?
          <input
            required
            maxLength={30}
            placeholder="Ex.: Theo"
            value={pet.name}
            onChange={(e) => update({ name: e.target.value })}
          />
        </label>
        <label>
          Qual sobrenome ele vai ganhar?
          <input
            required
            maxLength={36}
            placeholder="Ex.: Pereira"
            value={pet.family}
            onChange={(e) => update({ family: e.target.value })}
          />
        </label>
        <label>
          Raça
          <input
            list="racas"
            placeholder="Ex.: Vira-lata caramelo"
            maxLength={40}
            value={pet.breed || ""}
            onChange={(e) => update({ breed: e.target.value })}
          />
        </label>
        <datalist id="racas">
          {[
            "Shih-tzu",
            "Golden Retriever",
            "Border Collie",
            "Labrador",
            "Poodle",
            "Yorkshire",
            "Vira-lata caramelo",
            "Sem raça definida",
            "Persa",
            "Siamês",
          ].map((r) => (
            <option value={r} key={r} />
          ))}
        </datalist>
        <details>
          <summary>Adicionar mais detalhes</summary>
          <label>
            Sexo
            <select
              value={pet.sex || ""}
              onChange={(e) => update({ sex: e.target.value })}
            >
              <option value="">Não informar</option>
              <option>Macho</option>
              <option>Fêmea</option>
            </select>
          </label>
          <label>
            Nascimento
            <input
              type="date"
              onChange={(e) =>
                update({ birth: e.target.value.split("-").reverse().join("/") })
              }
            />
          </label>
          <label>
            Adoção
            <input
              type="date"
              onChange={(e) =>
                update({ date: e.target.value.split("-").reverse().join("/") })
              }
            />
          </label>
        </details>
        <fieldset disabled={busy}>
          <legend>Escolha sua foto favorita</legend>
          <input
            hidden
            type="file"
            accept="image/*"
            ref={file}
            onChange={(e) => upload(e.target)}
          />
          <input
            hidden
            type="file"
            accept="image/*"
            capture="environment"
            ref={camera}
            onChange={(e) => upload(e.target)}
          />
          <div className="options">
            <button type="button" onClick={() => file.current?.click()}>
              <Upload size={17} />
              {pet.photo ? "Trocar foto" : "Escolher foto"}
            </button>
            <button type="button" onClick={() => camera.current?.click()}>
              <Camera size={17} />
              Câmera
            </button>
          </div>
          <small>Até 10 MB • A foto fica só neste navegador.</small>
        </fieldset>
        <fieldset>
          <legend>Escolha a cor do documento</legend>
          <Options value={pet.color} change={(color) => update({ color })} />
        </fieldset>
        {pet.photo && (
          <div className="adjust">
            {(["zoom", "x", "y"] as const).map((key, i) => (
              <label key={key}>
                {["Zoom", "Horizontal", "Vertical"][i]}
                <input
                  type="range"
                  min={i ? 0 : 1}
                  max={i ? 100 : 4}
                  step={i ? 1 : 0.01}
                  value={pet[key]}
                  onChange={(e) => update({ [key]: +e.target.value })}
                />
              </label>
            ))}
          </div>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="cta" disabled={busy}>
          <Paw />
          Ver o RG do meu pet
        </button>
        <small>Você pode experimentar gratuitamente antes de comprar.</small>
      </form>
      <div className="live" ref={result} tabIndex={-1}>
        {done && (
          <h3>
            Agora é {pet.name} {pet.family}!
          </h3>
        )}
        <Document pet={pet} preview />
        {done ? (
          <>
            <p>Olha como ficou o RG com o sobrenome da sua família.</p>
            <div className="mini">
              <Document pet={pet} index={1} />
              <Document pet={pet} index={3} />
            </div>
            <Buy label={"Liberar RG, certidão e 6 bônus por " + price} />
            <small>{price} • Pagamento único</small>
            <button
              className="underline p-3"
              onClick={() => {
                finish(false);
                location.hash = "criar";
                document.getElementById("criar")?.scrollIntoView();
              }}
            >
              Editar dados
            </button>
          </>
        ) : (
          !pet.photo && (
            <small>Foto de exemplo • Escolha a sua para personalizar</small>
          )
        )}
      </div>
    </div>
  );
}
