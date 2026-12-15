"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import "./gallery.css";

const photos = [
  [23, "Gato laranja com certidão e RG"],
  [18, "Filhote de husky ao lado dos documentos"],
  [12, "Pug com certidão de nascimento e RG rosa"],
  [11, "Dois cães e seus kits de documentos"],
  [8, "Filhote na caminha ao lado da carteira de vacinação"],
  [6, "Gatinho de olhos azuis com a patinha sobre os documentos"],
  [4, "Cão de coleira rosa ao lado da certidão"],
  [1, "Pug no gramado com o RG na mão do tutor"],
] as const;
const src = (index: number) => "/galeria/" + photos[index][0] + ".webp";

function advance(el: HTMLDivElement, direction: number) {
  const step =
    el.children[1].getBoundingClientRect().left -
    el.children[0].getBoundingClientRect().left;
  const end = el.scrollWidth - el.clientWidth;
  const next = Math.round(el.scrollLeft / step) + direction;
  el.scrollTo({
    left: next < 0 ? end : next * step > end + 2 ? 0 : next * step,
  });
}

export default function GalleryRail() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setPaused(motion.matches);
    }
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.3),
      { threshold: 0.3 },
    );
    observer.observe(track.current!);
    return () => {
      motion.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!visible || hover || paused) return;
    const timer = setInterval(() => {
      if (
        !document.hidden &&
        !document.querySelector("dialog[open]") &&
        track.current
      )
        advance(track.current, 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [visible, hover, paused]);
  function move(direction: number) {
    setPaused(true);
    if (dialog.current?.open)
      setActive((i) => (i + direction + photos.length) % photos.length);
    else if (track.current) advance(track.current, direction);
  }
  function arrow(direction: number) {
    return (
      <button
        type="button"
        className="photoArrow"
        aria-label={direction === 1 ? "Próxima foto" : "Foto anterior"}
        onClick={() => move(direction)}
      >
        {direction === 1 ? <ChevronRight /> : <ChevronLeft />}
      </button>
    );
  }
  return (
    <div
      className="photoGallery"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Pets e seus documentos"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        className="photoTrack"
        ref={track}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onPointerDown={() => setPaused(true)}
        onFocus={() => setPaused(true)}
      >
        {photos.map(([id, label], i) => (
          <button
            key={id}
            aria-label={
              "Ampliar foto " + (i + 1) + " de " + photos.length + " — " + label
            }
            onClick={() => {
              setPaused(true);
              setActive(i);
              dialog.current?.showModal();
            }}
          >
            <img
              width={192}
              height={296}
              src={src(i)}
              alt={label}
              loading="lazy"
              decoding="async"
            />
            <ZoomIn aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="photoControls">
        {arrow(-1)}
        <button
          aria-label={paused ? "Iniciar apresentação" : "Pausar apresentação"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
        {arrow(1)}
      </div>
      <dialog ref={dialog} aria-label="Foto ampliada">
        <button
          className="close"
          aria-label="Fechar"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <img
          src={src(active)}
          alt={photos[active][1]}
          width={192}
          height={296}
          loading="lazy"
        />
        <div className="photoControls">
          {arrow(-1)}
          <span aria-live="polite">
            {active + 1} / {photos.length}
          </span>
          {arrow(1)}
        </div>
        <small>Foto da galeria Verifica Pet</small>
      </dialog>
    </div>
  );
}
