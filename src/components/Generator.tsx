import { useRef, useState } from "react";
import { Camera, Upload, LockKeyhole } from "lucide-react";
import { colors, price } from "../config/site";
import { type Pet } from "../lib/pet";
import { track } from "../lib/analytics";
import { Document, IdentityBack, Paw } from "./Documents";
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
    species: "",
    photo: "",
    color: colors[0],
    x: 50,
    y: 50,
    zoom: 1,
  });
  const [back, flip] = useState(false);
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
    if (selected.size > 50 * 1024 * 1024) {
      warn("Essa foto passa de 50 MB. Escolha outra ou tire uma agora.");
      return;
    }
    if (
      !selected.size ||
      selected.type === "image/svg+xml" ||
      /\.svgz?$/i.test(selected.name)
    ) {
      warn("Escolha uma foto em JPG, PNG, WebP ou HEIC.");
      return;
    }
    warn("");
    loading(true);
    try {
      const { preparePhoto } = await import("../lib/photo");
      const photo = URL.createObjectURL(await preparePhoto(selected));
      if (pet.photo) URL.revokeObjectURL(pet.photo);
      update({ photo, x: 50, y: 50, zoom: 1 });
      track("PetPhotoSelected");
    } catch {
      warn("Não foi possível abrir essa foto. Tente outra ou use a câmera.");
    } finally {
      loading(false);
    }
  }
  return (
    <div className={"builder duo " + (done ? "done" : "")}>
      <form
        className="pet-preview"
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
            result.current?.focus({ preventScroll: true });
            result.current?.scrollIntoView({ block: "center" });
          });
        }}
      >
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
        <fieldset disabled={busy}>
          <legend>Escolha sua foto favorita</legend>
          <input
            hidden
            type="file"
            accept="image/*,.heic,.heif"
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
          <small role="status">
            {busy
              ? "Preparando a foto do seu pet..."
              : "Escolha uma foto da sua galeria ou tire uma agora. ❤️"}
          </small>
        </fieldset>
        <fieldset>
          <legend>Escolha a cor do documento</legend>
          <Options value={pet.color} change={(color) => update({ color })} />
        </fieldset>
        {pet.photo && (
          <div className="adjust">
            {(["zoom", "y", "x"] as const).map((key, i) => (
              <label key={key}>
                {["Zoom", "Horizontal", "Vertical"][i]}
                <input
                  type="range"
                  min={i ? 0 : 1}
                  max={i ? 100 : 4}
                  step={i ? 1 : 0.01}
                  value={key === "x" ? 100 - pet.x : pet[key]}
                  onChange={(e) => {
                    const value = e.target.valueAsNumber;
                    // A foto gira 90° à esquerda no RG. Os controles seguem os eixos da tela.
                    update({ [key]: key === "x" ? 100 - value : value });
                  }}
                />
              </label>
            ))}
          </div>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="cta" disabled={busy}>
          <Paw />
          Ver meu RG grátis
        </button>
        <small>Você pode experimentar gratuitamente antes de comprar.</small>
      </form>
      <div className="live" ref={result} tabIndex={-1}>
        {done && (
          <h3>
            Agora é {pet.name} {pet.family}!
          </h3>
        )}
        {done && (
          <div className="sides">
            <button aria-pressed={!back} onClick={() => flip(false)}>
              Frente
            </button>
            <button aria-pressed={back} onClick={() => flip(true)}>
              Verso <LockKeyhole size={14} />
            </button>
          </div>
        )}
        <div className="face" key={String(back)}>
          {back ? (
            <IdentityBack pet={pet} locked />
          ) : (
            <Document pet={pet} preview />
          )}
        </div>
        {done ? (
          <>
            <p>RG, certidão de adoção e mais 6 bônus</p>
            <Buy label={"Liberar meu kit completo por " + price} />
            <small>Pagamento único • 8 documentos personalizados</small>
            <button
              className="underline p-3"
              onClick={() => {
                flip(false);
                finish(false);
                requestAnimationFrame(() =>
                  document.getElementById("criar")?.scrollIntoView(),
                );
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
