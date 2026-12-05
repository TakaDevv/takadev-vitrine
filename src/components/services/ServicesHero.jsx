import { Fragment, useRef } from "react";
import { ArrowDown, Handshake, Layers, Wrench } from "lucide-react";
import Button from "../common/Button.jsx";
import Container from "../common/Container.jsx";
import usePointerParallax from "../common/usePointerParallax.js";
import ServicesShowcase from "./ServicesShowcase.jsx";

const headline = "Des solutions digitales sur mesure pour faire avancer votre entreprise".split(" ");

const promises = [
  { label: "Expertise technique", icon: Wrench },
  { label: "Solutions sur mesure", icon: Layers },
  { label: "Accompagnement dédié", icon: Handshake },
];

export default function ServicesHero() {
  const ref = useRef(null);
  usePointerParallax(ref);

  return (
    <header ref={ref} className="theme-dark relative isolate overflow-clip bg-night-900">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="light-field" />
        <div className="hero-spot" />
      </div>

      <Container className="grid items-center gap-14 pt-32 pb-20 sm:pt-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pt-40 lg:pb-28">
        <div className="hero-copy" data-parallax>
          <p className="enter section-label" style={{ "--d": "60ms" }}>
            <span aria-hidden="true" className="section-tick" />
            Nos services
          </p>
          <h1 className="mt-6 max-w-[19ch] font-display text-[clamp(2.3rem,1.3rem+3vw,3.9rem)] leading-[1.05] font-bold tracking-[-0.035em] text-ink-50">
            {headline.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className={`hero-word ${word === "avancer" ? "relative" : ""}`}>
                  <span className={word === "avancer" ? "text-[#60a5fa]" : undefined} style={{ "--i": index }}>
                    {word}
                  </span>
                  {word === "avancer" ? <span aria-hidden="true" className="accent-line" /> : null}
                </span>
                {index < headline.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>
          <p className="enter mt-6 max-w-xl text-lg leading-relaxed text-ink-300 sm:text-xl" style={{ "--d": "700ms" }}>
            De la conception à la mise en production, TAKADEV vous accompagne avec une expertise complète pour
            transformer vos idées en solutions numériques performantes et durables.
          </p>
          <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--d": "820ms" }}>
            <Button to="/contact" arrow>
              Parlons de votre projet
            </Button>
            <a href="#catalogue" className="btn btn-ghost">
              <span>Explorer nos services</span>
              <ArrowDown aria-hidden="true" size={16} className="btn-arrow-down" />
            </a>
          </div>
          <ul className="enter mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6" style={{ "--d": "960ms" }}>
            {promises.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2.5 text-[0.95rem] font-medium text-ink-50">
                <span className="grid size-8 place-items-center rounded-lg border border-[#60a5fa]/30 bg-blue-600/20 text-blue-400">
                  <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="enter" style={{ "--d": "300ms" }}>
          <div className="hero-visual-scroll" data-parallax>
            <ServicesShowcase />
          </div>
        </div>
      </Container>
    </header>
  );
}
