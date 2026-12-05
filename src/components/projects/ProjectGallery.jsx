import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

// Every screenshot of one project: a large viewer, thumbnails, and a full-screen view.
export default function ProjectGallery({ project }) {
  const images = project.images;
  const [index, setIndex] = useState(0);
  const dialogRef = useRef(null);
  const swipeRef = useRef(null);
  const count = images.length;
  const current = images[index];

  function go(step) {
    setIndex((value) => (value + step + count) % count);
  }

  if (!current) {
    return null;
  }

  function onKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  function onPointerDown(event) {
    swipeRef.current = event.pointerType === "mouse" ? null : event.clientX;
  }

  function onPointerUp(event) {
    if (swipeRef.current === null) {
      return;
    }
    const delta = event.clientX - swipeRef.current;
    swipeRef.current = null;
    if (Math.abs(delta) > 50) {
      go(delta < 0 ? 1 : -1);
    }
  }

  const label = `${project.name} — ${current.caption}`;

  return (
    <div aria-roledescription="galerie" aria-label={`Captures de ${project.name}`} onKeyDown={onKeyDown}>
      <div
        className="theme-dark relative rounded-[24px] border border-line bg-night-900 p-2 shadow-[0_40px_80px_-40px_rgb(11_22_48/0.6)] sm:p-3"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{ touchAction: "pan-y" }}
      >
        <div aria-hidden="true" className="flex items-center gap-2 px-2 pt-1 pb-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded-md bg-night-700 px-3 py-1 font-mono text-[0.68rem] tracking-wide text-ink-400">
            {project.name} · capture {index + 1}/{count}
          </span>
        </div>

        <div className="group relative aspect-[16/10] overflow-hidden rounded-[16px] bg-night-800">
          {images.map((image, position) => (
            <img
              key={image.src}
              src={image.src}
              alt={position === index ? label : ""}
              aria-hidden={position === index ? undefined : "true"}
              width="1600"
              height="1000"
              decoding="async"
              loading={position === 0 ? "eager" : "lazy"}
              className={`carousel-shot absolute inset-0 size-full object-cover object-top ${position === index ? "is-active" : ""}`}
            />
          ))}
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="carousel-control absolute top-3 right-3"
            aria-label="Afficher la capture en plein écran"
          >
            <Maximize2 aria-hidden="true" size={17} />
          </button>
        </div>

        <div className="flex flex-col gap-4 px-2 pt-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-300" aria-live="polite">
            <span className="font-mono text-ink-400">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <span className="mx-2 text-ink-400" aria-hidden="true">
              ·
            </span>
            {current.caption}
          </p>
          {count > 1 ? (
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => go(-1)} className="carousel-control" aria-label="Capture précédente">
                <ArrowLeft aria-hidden="true" size={18} />
              </button>
              <button type="button" onClick={() => go(1)} className="carousel-control" aria-label="Capture suivante">
                <ArrowRight aria-hidden="true" size={18} />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {count > 1 ? (
        <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-8" aria-label="Toutes les captures">
          {images.map((image, position) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setIndex(position)}
                aria-current={position === index ? "true" : undefined}
                aria-label={`Capture ${position + 1} : ${image.caption}`}
                className={`gallery-thumb block w-full overflow-hidden rounded-xl border-2 ${
                  position === index ? "border-blue-400" : "border-transparent"
                }`}
              >
                <img
                  src={image.src}
                  alt=""
                  width="160"
                  height="100"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-label={label}
        className="gallery-dialog m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-[#0b1630]/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <figure className="flex max-h-[94dvh] w-[min(96vw,1600px)] flex-col gap-3">
          <img
            src={current.src}
            alt={label}
            width="1600"
            height="1000"
            className="max-h-[84dvh] w-full rounded-xl object-contain"
          />
          <figcaption className="flex items-center justify-between gap-4 text-sm text-white">
            <span>{current.caption}</span>
            <span className="flex shrink-0 gap-2">
              {count > 1 ? (
                <>
                  <button type="button" onClick={() => go(-1)} className="gallery-dialog-btn" aria-label="Capture précédente">
                    <ArrowLeft aria-hidden="true" size={18} />
                  </button>
                  <button type="button" onClick={() => go(1)} className="gallery-dialog-btn" aria-label="Capture suivante">
                    <ArrowRight aria-hidden="true" size={18} />
                  </button>
                </>
              ) : null}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="gallery-dialog-btn"
                aria-label="Fermer"
                autoFocus
              >
                <X aria-hidden="true" size={18} />
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </div>
  );
}
