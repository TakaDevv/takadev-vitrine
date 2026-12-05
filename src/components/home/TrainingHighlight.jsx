import { Check } from "lucide-react";
import { trainingAudiences, trainingDomains } from "../../data/training.js";
import Button from "../common/Button.jsx";
import Container from "../common/Container.jsx";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import { TrainingDemo } from "../services/ServiceDemos.jsx";
import DemoStage from "../services/demos/DemoStage.jsx";

// Home band that gives training the same weight as the other services.
export default function TrainingHighlight() {
  return (
    <section aria-labelledby="formation-apercu" className="border-y border-line bg-night-800 py-16 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading
            id="formation-apercu"
            eyebrow="Formation"
            title="Former vos équipes, pas seulement livrer des outils."
            description="TAKADEV forme les étudiants, les équipes informatiques et les utilisateurs, avec des programmes pratiques adaptés à leur niveau."
          />
          <Reveal delay={100}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {trainingDomains.map((domain) => (
                <li key={domain.title} className="rounded-full border border-line bg-night-900 px-3 py-1 text-sm font-semibold text-ink-50">
                  {domain.title}
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {trainingAudiences.slice(0, 4).map((audience) => (
                <li key={audience.title} className="flex items-center gap-2 text-[0.95rem]">
                  <Check aria-hidden="true" size={16} className="shrink-0 text-blue-400" strokeWidth={2.6} />
                  {audience.title}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/formation" arrow>
                Découvrir nos formations
              </Button>
              <Button to="/contact?service=formation-conseil" variant="ghost">
                Demander un programme
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div className="overflow-clip rounded-[20px] border border-line bg-night-900 p-2 shadow-lift">
            <div className="overflow-clip rounded-[14px]">
              <DemoStage label="Module de formation DevOps avec vidéo, programme et quiz validé">
                <TrainingDemo />
              </DemoStage>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
