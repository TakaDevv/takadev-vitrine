import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { getProjectsWithImages } from "../../data/projects.js";

const SHOT_MS = 4500;

function pad(value) {
  return String(value).padStart(2, "0");
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

// Real screenshots, one project at a time: screens advance on their own, then the next project.
// Autoplay stops on hover, on focus, off screen, and never starts under reduced motion.
export default function ProjectsCarousel({ headingAs: Heading = "h3" }) {
  const projects = getProjectsWithImages();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);
  const swipeRef = useRef(null);

  const count = projects.length;
  const project = projects[active];
  const running = playing && !held && visible;

  const goTo = useCallback(
    (index) => {
      setActive((index + count) % count);
      setShot(0);
    },
    [count],
  );

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !project) {
      return undefined;
    }
    const timer = setTimeout(() => {
      if (shot < project.images.length - 1) {
        setShot(shot + 1);
      } else {
        goTo(active + 1);
      }
    }, SHOT_MS);
    return () => clearTimeout(timer);
  }, [running, shot, active, project, goTo]);

  if (!project) {
    return null;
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
      goTo(active + (delta < 0 ? 1 : -1));
    }
  }

  const current = project.images[shot];

  return (
    <section
      ref={rootRef}
      aria-roledescription="carrousel"
      aria-label="Aperçu des réalisations"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHeld(false);
        }
      }}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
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
              {project.name} · capture {shot + 1}/{project.images.length}
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-night-800">
            {project.images.map((image, index) => (
              <img
                key={image.src}
                src={image.src}
                alt={index === shot ? `${project.name} — ${image.caption}` : ""}
                aria-hidden={index === shot ? undefined : "true"}
                width="1600"
                height="1000"
                decoding="async"
                loading={active === 0 && index === 0 ? "eager" : "lazy"}
                className={`carousel-shot absolute inset-0 size-full object-cover object-top ${
                  index === shot ? "is-active" : ""
                }`}
              />
            ))}
            <Link
              to={project.url}
              tabIndex={-1}
              aria-hidden="true"
              className="group absolute inset-0 flex items-end justify-end p-3"
            >
              <span className="flex items-center gap-2 rounded-full bg-[#0b1630]/85 px-3.5 py-2 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 size={14} />
                Voir toutes les captures
              </span>
            </Link>
          </div>

          <div className="flex flex-col gap-3 px-2 pt-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-300" aria-live={running ? "off" : "polite"}>
              {current.caption}
            </p>
            {project.images.length > 1 ? (
              <ul className="flex shrink-0 gap-1.5" aria-label="Captures">
                {project.images.map((image, index) => (
                  <li key={image.src}>
                    <button
                      type="button"
                      onClick={() => setShot(index)}
                      aria-label={`Capture ${index + 1} sur ${project.images.length} : ${image.caption}`}
                      aria-current={index === shot ? "true" : undefined}
                      className="group flex h-6 w-9 items-center"
                    >
                      <span className="relative block h-1 w-full overflow-hidden rounded-full bg-line-strong">
                        <span
                          key={`${active}-${shot}-${running}`}
                          className={`carousel-progress absolute inset-0 rounded-full bg-blue-400 ${
                            index < shot ? "is-done" : index === shot ? (running ? "is-running" : "is-done") : ""
                          }`}
                          style={{ "--shot-ms": `${SHOT_MS}ms` }}
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div key={project.id} className="carousel-info">
          <p className="font-mono text-xs tracking-[0.12em] text-blue-400 uppercase">
            {pad(active + 1)} / {pad(count)} · {project.type}
          </p>
          <Heading className="mt-4 font-display text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)] leading-[1.08] font-bold tracking-tight text-ink-50">
            {project.name}
          </Heading>
          <p className="mt-5 text-lg leading-relaxed">{project.description}</p>
          {project.technologies.length > 0 ? (
            <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-line-strong px-2.5 py-1 font-mono text-xs text-ink-300"
                >
                  {technology}
                </li>
              ))}
            </ul>
          ) : null}
          <Link to={project.url} className="btn btn-primary mt-8">
            <span>
              Découvrir le projet<span className="sr-only"> {project.name}</span>
            </span>
            <ArrowRight aria-hidden="true" size={16} className="btn-arrow" />
          </Link>
          <p className="mt-3 text-sm text-ink-400">
            {project.images.length} captures, fonctionnalités et espaces utilisateurs
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0" aria-label="Choisir un projet">
          {projects.map((item, index) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === active ? "true" : undefined}
                className={`flex min-h-12 items-center gap-3 rounded-xl border py-1.5 pr-4 pl-1.5 text-left transition-colors duration-200 ${
                  index === active
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-night-800 text-ink-50 hover:border-line-strong"
                }`}
              >
                <img
                  src={item.image}
                  alt=""
                  width="64"
                  height="40"
                  loading="lazy"
                  className="h-9 w-14 rounded-md object-cover object-top"
                />
                <span className="font-display text-sm font-semibold whitespace-nowrap">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            className="carousel-control"
            aria-label="Projet précédent"
          >
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="carousel-control"
            aria-label={playing ? "Mettre le défilement en pause" : "Lancer le défilement"}
          >
            {playing ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            className="carousel-control"
            aria-label="Projet suivant"
          >
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-400">
        Captures prises sur les applications lancées avec leurs données de démonstration.
      </p>
    </section>
  );
}
