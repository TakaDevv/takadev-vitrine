import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import Container from "../components/common/Container.jsx";
import PageIntro from "../components/common/PageIntro.jsx";
import Reveal from "../components/common/Reveal.jsx";
import Seo from "../components/common/Seo.jsx";
import ProjectGallery from "../components/projects/ProjectGallery.jsx";
import { company } from "../data/company.js";
import { getProject, getVisibleProjects } from "../data/projects.js";
import NotFoundPage from "./NotFoundPage.jsx";

function pad(value) {
  return String(value).padStart(2, "0");
}

function SectionTitle({ id, label, children }) {
  return (
    <>
      <p className="section-label">
        <span aria-hidden="true" className="section-tick" />
        {label}
      </p>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-semibold tracking-tight text-ink-50"
      >
        {children}
      </h2>
    </>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = getProject(id);

  if (!project) {
    return <NotFoundPage />;
  }

  const all = getVisibleProjects();
  const position = all.findIndex((item) => item.id === project.id);
  const next = all[(position + 1) % all.length];
  const others = all.filter((item) => item.id !== project.id);

  return (
    <>
      <Seo title={`${project.name} — Réalisation`} description={project.tagline ?? project.description} />
      <PageIntro
        eyebrow={`Réalisation ${pad(position + 1)} / ${pad(all.length)} · ${project.type}`}
        title={project.name}
        description={project.tagline ?? project.description}
      >
        <Link
          to="/realisations"
          className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-300 transition-colors hover:text-ink-50"
        >
          <ArrowLeft
            aria-hidden="true"
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Toutes les réalisations
        </Link>
      </PageIntro>

      {project.images.length > 0 ? (
        <section aria-labelledby="captures" className="pt-16 sm:pt-20 lg:pt-24">
          <Container>
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionTitle id="captures" label={`${project.images.length} captures`}>
                  L’application en images
                </SectionTitle>
              </div>
              <p className="max-w-sm text-sm text-ink-400">
                Captures prises sur l’application lancée avec ses données de démonstration.
              </p>
            </Reveal>
            <Reveal>
              <ProjectGallery key={project.id} project={project} />
            </Reveal>
          </Container>
        </section>
      ) : null}

      <div className="py-16 sm:py-20 lg:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="grid gap-16 lg:col-span-7">
            <section aria-labelledby="projet">
              <Reveal>
                <SectionTitle id="projet" label="Le projet">
                  Le besoin et la réponse
                </SectionTitle>
              </Reveal>
              <Reveal delay={60} className="mt-6 grid gap-5 text-lg leading-relaxed">
                {(project.context ?? [project.description]).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            </section>

            {project.features?.length ? (
              <section aria-labelledby="fonctionnalites">
                <Reveal>
                  <SectionTitle id="fonctionnalites" label={`${project.features.length} fonctionnalités`}>
                    Ce que fait l’application
                  </SectionTitle>
                </Reveal>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature, index) => (
                    <Reveal
                      as="li"
                      key={feature}
                      delay={(index % 2) * 60}
                      className="flex gap-3 rounded-[14px] border border-line bg-night-800 p-4 leading-snug"
                    >
                      <span className="icon-tile size-7 rounded-lg">
                        <Check aria-hidden="true" size={15} />
                      </span>
                      <span className="pt-0.5 text-ink-50">{feature}</span>
                    </Reveal>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <Reveal as="aside" delay={120} className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-[20px] border border-line bg-night-800 p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink-50">En bref</h2>
              <dl className="mt-6 grid gap-5 text-sm">
                <div>
                  <dt className="font-mono text-xs tracking-[0.12em] text-ink-400 uppercase">Type</dt>
                  <dd className="mt-1.5 text-base text-ink-50">{project.type}</dd>
                </div>
                {project.audience ? (
                  <div>
                    <dt className="font-mono text-xs tracking-[0.12em] text-ink-400 uppercase">Pour qui</dt>
                    <dd className="mt-1.5 text-base text-ink-50">{project.audience}</dd>
                  </div>
                ) : null}
                {project.technologies.length ? (
                  <div>
                    <dt className="font-mono text-xs tracking-[0.12em] text-ink-400 uppercase">Technologies</dt>
                    <dd className="mt-2.5">
                      <ul className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-md border border-line-strong px-2.5 py-1 font-mono text-xs text-ink-300"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ) : null}
              </dl>

              {project.spaces?.length ? (
                <>
                  <h3 className="mt-8 border-t border-line pt-6 font-display text-base font-semibold text-ink-50">
                    {project.spaces.length > 1 ? `${project.spaces.length} espaces utilisateurs` : "Espace utilisateur"}
                  </h3>
                  <ul className="mt-4 grid gap-4 text-sm leading-relaxed">
                    {project.spaces.map((space) => (
                      <li key={space.name}>
                        <span className="font-semibold text-ink-50">{space.name}</span>
                        <span className="mt-0.5 block">{space.text}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {project.limits ? (
                <p className="mt-8 rounded-xl bg-night-700 p-4 text-sm leading-relaxed text-ink-300">{project.limits}</p>
              ) : null}
            </div>
          </Reveal>
        </Container>
      </div>

      <section aria-labelledby="projet-similaire" className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <Reveal className="theme-dark relative isolate overflow-hidden rounded-[28px] bg-night-900 px-6 py-12 text-center sm:px-10 sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="bg-grid absolute inset-0" />
              <div className="light-field" />
            </div>
            <h2
              id="projet-similaire"
              className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-bold tracking-tight text-ink-50"
            >
              Un projet du même type ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed">
              Décrivez votre besoin : TAKADEV revient vers vous pour préciser le périmètre et les prochaines étapes.
            </p>
            <div className="mx-auto mt-8 flex max-w-xl flex-col justify-center gap-3 sm:flex-row">
              <Button to="/contact" arrow>
                Parlons de votre projet
              </Button>
              <a href={company.phoneHref} className="btn btn-ghost">
                Appeler le {company.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="autres-realisations" className="border-t border-line bg-night-800 py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="autres-realisations" className="font-display text-2xl font-semibold tracking-tight text-ink-50">
              Autres réalisations
            </h2>
            <Link
              to={next.url}
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-300 transition-colors hover:text-ink-50"
            >
              Projet suivant : {next.name}
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((item, index) => (
              <Reveal as="li" key={item.id} delay={(index % 5) * 50}>
                <Link
                  to={item.url}
                  className="group block overflow-hidden rounded-[16px] border border-line bg-night-700/60 transition-colors duration-300 hover:border-line-strong"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      width="320"
                      height="200"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <span className="flex items-center justify-between gap-3 px-4 py-3 font-display font-semibold text-ink-50">
                    {item.name}
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      className="text-ink-400 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
