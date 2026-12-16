import { useState, type CSSProperties } from 'react';
import { projects } from './data/projects';
import { profile } from './data/profile';
import type { Project } from './types';
import { ExternalIcon, ProjectCard, projectAnchor } from './components/ProjectCard';
import { Lightbox } from './components/Lightbox';
import { Contact } from './components/Contact';
import { ThemeToggle } from './components/ThemeToggle';

const NAV = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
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
              <svg viewBox="0 0 64 64" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24 20 12 32l12 12M40 20l12 12-12 12M35 16l-6 32" />
              </svg>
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
        <section className="hero" aria-labelledby="hero-titulo">
          <div className="container hero__inner">
            <div className="hero__intro">
              <p className="hero__role">{profile.role}</p>
              <h1 id="hero-titulo" className="hero__title">
                {profile.handle}
              </h1>
              <p className="hero__pitch">{profile.pitch}</p>
              <div className="hero__actions">
                <a className="button button--primary" href="#proyectos">
                  Ver los proyectos
                </a>
                <a className="button" href="#contacto">
                  Contactar
                </a>
                <a className="button button--quiet" href={profile.contact.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                  <span className="visually-hidden"> (se abre en otra pestaña)</span>
                  <ExternalIcon />
                </a>
              </div>
            </div>

            <div className="showcase">
              <h2 className="showcase__title">Publicados y en mantenimiento</h2>
              <ul className="showcase__list">
                {projects.map((p, i) => (
                  <li key={p.slug} style={{ '--i': i } as CSSProperties}>
                    <a className="showcase__row" href={`#${projectAnchor(p.slug)}`}>
                      <span className="showcase__name">{p.title}</span>
                      <span className="showcase__desc">{p.tagline}</span>
                      {p.status && (
                        <span className="showcase__state">
                          <span className="project__live-dot" aria-hidden="true" />
                          {p.status}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="proyectos" className="section" aria-labelledby="proyectos-titulo">
          <div className="container">
            <header className="section__head">
              <h2 id="proyectos-titulo" className="section__title">
                Proyectos
              </h2>
              <p className="section__lede">
                Productos completos, publicados y abiertos a cualquiera. Pulsa una captura para verla a tamaño completo.
              </p>
            </header>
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

        <section id="sobre-mi" className="section section--alt" aria-labelledby="sobre-mi-titulo">
          <div className="container about">
            <header className="about__intro">
              <h2 id="sobre-mi-titulo" className="section__title">
                Sobre mí
              </h2>
              <p className="about__text">{profile.about}</p>
            </header>
            <div>
              <h3 className="subheading">Tecnologías que uso</h3>
              <dl className="skills">
                {profile.skills.map((g) => (
                  <div key={g.name} className="skills__group">
                    <dt>{g.name}</dt>
                    <dd>
                      <ul className="tags">
                        {g.items.map((i) => (
                          <li key={i} className="tag">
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

        <section id="contacto" className="section" aria-labelledby="contacto-titulo">
          <div className="container">
            <h2 id="contacto-titulo" className="section__title">
              Contacto
            </h2>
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
