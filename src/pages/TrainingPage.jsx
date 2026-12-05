import {
  ArrowDown,
  Building2,
  Cloud,
  Code2,
  GitBranch,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Laptop,
  LineChart,
  PenTool,
  RefreshCw,
  Rocket,
  Shield,
  Smartphone,
  Users,
  Video,
} from "lucide-react";
import Button from "../components/common/Button.jsx";
import Container from "../components/common/Container.jsx";
import CtaBand from "../components/common/CtaBand.jsx";
import Reveal from "../components/common/Reveal.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import Seo from "../components/common/Seo.jsx";
import { TrainingDemo } from "../components/services/ServiceDemos.jsx";
import DemoStage from "../components/services/demos/DemoStage.jsx";
import { DevTrainingDemo } from "../components/services/demos/data.jsx";
import { trainingAudiences, trainingDomains, trainingFormats, trainingSteps } from "../data/training.js";

const icons = {
  Building2,
  Cloud,
  Code2,
  GitBranch,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Laptop,
  LineChart,
  PenTool,
  RefreshCw,
  Rocket,
  Shield,
  Smartphone,
  Users,
  Video,
};

function pad(value) {
  return String(value).padStart(2, "0");
}

function Icon({ name, size = 20 }) {
  const Component = icons[name];
  return Component ? <Component aria-hidden="true" size={size} strokeWidth={1.7} /> : null;
}

export default function TrainingPage() {
  return (
    <>
      <Seo
        title="Formation"
        description="Formations TAKADEV en développement, DevOps, cybersécurité, cloud et outils numériques, pour les étudiants, les équipes informatiques, les entreprises et les administrations."
      />

      {/* Hero */}
      <header className="theme-dark relative isolate overflow-clip bg-night-900">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0" />
          <div className="light-field" />
        </div>
        <Container className="grid items-center gap-12 pt-32 pb-20 sm:pt-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pt-40 lg:pb-28">
          <div>
            <p className="enter section-label" style={{ "--d": "60ms" }}>
              <span aria-hidden="true" className="section-tick" />
              Formation
            </p>
            <h1
              className="enter mt-6 max-w-[18ch] font-display text-[clamp(2.3rem,1.3rem+3vw,3.9rem)] leading-[1.05] font-bold tracking-[-0.035em] text-ink-50"
              style={{ "--d": "140ms" }}
            >
              Former vos équipes aux technologies qui font <span className="text-[#60a5fa]">avancer</span> votre activité.
            </h1>
            <p className="enter mt-6 max-w-xl text-lg leading-relaxed text-ink-300 sm:text-xl" style={{ "--d": "260ms" }}>
              TAKADEV forme les étudiants, les équipes informatiques et les utilisateurs aux technologies et aux outils
              numériques, avec des programmes pratiques construits autour de vos objectifs.
            </p>
            <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--d": "380ms" }}>
              <Button to="/contact?service=formation-conseil" arrow>
                Demander un programme
              </Button>
              <a href="#domaines" className="btn btn-ghost">
                <span>Voir les domaines</span>
                <ArrowDown aria-hidden="true" size={16} className="btn-arrow-down" />
              </a>
            </div>
            <ul className="enter mt-10 flex flex-wrap gap-2 border-t border-line pt-6" style={{ "--d": "500ms" }}>
              {["Développement", "DevOps", "Cybersécurité", "Cloud", "Outils numériques"].map((item) => (
                <li key={item} className="rounded-full border border-[#2d4a8a] bg-[#12224a] px-3 py-1 text-sm font-semibold text-white">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="enter relative" style={{ "--d": "300ms" }}>
            <div className="overflow-clip rounded-[20px] border border-[#2d4a8a] bg-[#12224a] p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
              <div className="overflow-clip rounded-[14px]">
                <DemoStage label="Module de formation DevOps avec vidéo, programme et quiz validé">
                  <TrainingDemo />
                </DemoStage>
              </div>
            </div>
            <div className="hero-float absolute -bottom-8 -left-4 hidden w-[58%] overflow-clip rounded-[16px] border border-[#2d4a8a] bg-[#12224a] p-1.5 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.85)] sm:block">
              <div className="overflow-clip rounded-[12px]">
                <DemoStage label="Exercice de programmation avec tests validés">
                  <DevTrainingDemo />
                </DemoStage>
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* Domains */}
      <section id="domaines" aria-labelledby="domaines-titre" className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            id="domaines-titre"
            index="01"
            eyebrow="Domaines de formation"
            title="Huit domaines, du code aux outils du quotidien."
            description="Chaque domaine se décline en modules, assemblés selon le niveau des participants et les objectifs fixés."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trainingDomains.map((domain, index) => (
              <Reveal as="li" key={domain.title} delay={(index % 4) * 70}>
                <article className="training-card flex h-full flex-col rounded-[18px] border border-line bg-night-800 p-6">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <Icon name={domain.icon} />
                    </span>
                    <span className="font-mono text-xs text-ink-400">{pad(index + 1)}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{domain.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-[0.95rem]">
                    {domain.topics.map((topic) => (
                      <li key={topic} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2563eb]" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Audiences */}
      <section aria-labelledby="publics-titre" className="border-y border-line bg-night-800 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="publics-titre"
              index="02"
              eyebrow="Pour qui"
              title="Des formations pour chaque public."
              description="Du premier contact avec un outil jusqu’à la spécialisation technique, chaque parcours part du niveau réel des participants."
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {trainingAudiences.map((audience, index) => (
              <Reveal as="li" key={audience.title} delay={(index % 2) * 80}>
                <div className="training-card flex h-full gap-4 rounded-[18px] border border-line bg-night-900 p-5">
                  <span className="icon-tile">
                    <Icon name={audience.icon} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-ink-50">{audience.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed">{audience.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Formats */}
      <section aria-labelledby="formats-titre" className="theme-dark relative isolate overflow-clip bg-night-900 py-16 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="light-field light-field--low" />
        </div>
        <Container>
          <SectionHeading
            id="formats-titre"
            index="03"
            eyebrow="Formats"
            title="Le format qui convient à votre organisation."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trainingFormats.map((format, index) => (
              <Reveal as="li" key={format.title} delay={index * 70}>
                <div className="training-card h-full rounded-[18px] border border-[#2d4a8a] bg-[#12224a] p-6">
                  <span className="grid size-11 place-items-center rounded-[10px] bg-[#2563eb] text-white">
                    <Icon name={format.icon} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{format.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#c3ccdb]">{format.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Steps */}
      <section aria-labelledby="deroulement-titre" className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            id="deroulement-titre"
            index="04"
            eyebrow="Déroulement"
            title="Une formation construite avec vous, en quatre temps."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {trainingSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90} className="relative border-t-2 border-[#2563eb] pt-6">
                <span className="font-mono text-sm font-semibold text-blue-400">{pad(index + 1)}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink-50">{step.title}</h3>
                <p className="mt-2 leading-relaxed">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
