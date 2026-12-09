import { useState } from 'react';
import { projects } from './data/projects';
import { profile } from './data/profile';
import type { Project } from './types';
import { ProjectCard } from './components/ProjectCard';
import { Lightbox } from './components/Lightbox';
import { Contact } from './components/Contact';
import { ThemeToggle } from './components/ThemeToggle';

const NAV = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

export function App() {
  const [viewer, setViewer] = useState<{ project: Project; index: number } | null>(null);

  return (
    <>
      <a className="skip-link" href="#proyectos">
        Saltar a los proyectos
      </a>

      <header className="topbar">
        <div className="container topbar__inner">
          <a className="brand" href="#inicio" aria-label={`${profile.handle}, inicio`}>
            <span className="brand__mark" aria-hidden="true">
              {'</>'}
            </span>
            {profile.handle}
          </a>
          <nav aria-label="Secciones">
            <ul className="topbar__nav">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container">
            <p className="eyebrow">Portfolio</p>
            <h1 className="hero__title">{profile.handle}</h1>
            <p className="hero__role">{profile.role}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#proyectos">
                Ver proyectos
              </a>
              <a className="button" href="#contacto">
                Contacto
              </a>
              <a className="button" href={profile.contact.github} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="section section--alt" aria-labelledby="sobre-mi-titulo">
          <div className="container about">
            <div>
              <SectionHeading id="sobre-mi-titulo" kicker="01" title="Sobre mí" />
              <p className="about__text">{profile.about}</p>
            </div>
            <div>
              <h3 className="subheading">Tecnologías que uso</h3>
              <dl className="skills">
                {profile.skills.map((g) => (
                  <div key={g.name} className="skills__group">
                    <dt>{g.name}</dt>
                    <dd>
                      <ul className="chips">
                        {g.items.map((i) => (
                          <li key={i} className="chip">
                            {i}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="proyectos" className="section" aria-labelledby="proyectos-titulo">
          <div className="container">
            <SectionHeading id="proyectos-titulo" kicker="02" title="Proyectos" />
            <div className="projects">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} onOpenImage={(project, index) => setViewer({ project, index })} />
              ))}
              <div className="project-soon">
                <p className="project-soon__label">Próximamente</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="section section--alt" aria-labelledby="contacto-titulo">
          <div className="container">
            <SectionHeading id="contacto-titulo" kicker="03" title="Contacto" />
            <Contact contact={profile.contact} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© 2026 JLproj3cts. Todos los derechos reservados.</p>
          <p className="footer__small">Hecho con React, TypeScript y Vite.</p>
        </div>
      </footer>

      {viewer && (
        <Lightbox
          title={viewer.project.title}
          shots={viewer.project.screenshots}
          index={viewer.index}
          onIndexChange={(index) => setViewer({ ...viewer, index })}
          onClose={() => setViewer(null)}
        />
      )}
    </>
  );
}

function SectionHeading({ id, kicker, title }: { id: string; kicker: string; title: string }) {
  return (
    <h2 id={id} className="section__title">
      <span className="section__kicker" aria-hidden="true">
        {kicker}
      </span>
      {title}
    </h2>
  );
}
