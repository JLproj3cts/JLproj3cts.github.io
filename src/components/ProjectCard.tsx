import type { Project } from '../types';
import { asset } from '../lib/asset';

interface Props {
  project: Project;
  onOpenImage: (project: Project, index: number) => void;
}

/** Ancla de cada proyecto: la usan el índice de la portada y la propia tarjeta. */
export const projectAnchor = (slug: string) => `proyecto-${slug}`;

export function ProjectCard({ project, onOpenImage }: Props) {
  const [cover, ...rest] = project.screenshots;
  const headingId = `${projectAnchor(project.slug)}-titulo`;

  return (
    <article
      id={projectAnchor(project.slug)}
      className={`project${project.featured ? ' project--featured' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="project__media">
        <div className="project__gallery">
          {cover ? (
            <button type="button" className="project__cover" onClick={() => onOpenImage(project, 0)}>
              <img src={asset(cover.src)} alt={cover.alt} loading="lazy" decoding="async" width={1500} height={1000} />
              <span className="project__zoom">Ver las {project.screenshots.length} capturas</span>
            </button>
          ) : (
            <div className="project__placeholder" aria-hidden="true">
              <span>{project.title}</span>
            </div>
          )}
          {rest.length > 0 && (
            <ul className="project__thumbs" aria-label={`Más capturas de ${project.title}`}>
              {rest.map((shot, i) => (
                <li key={shot.src}>
                  <button type="button" onClick={() => onOpenImage(project, i + 1)} aria-label={`Ampliar: ${shot.alt}`}>
                    <img src={asset(shot.src)} alt="" loading="lazy" decoding="async" width={1500} height={1000} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="project__body">
        <header className="project__head">
          <h3 id={headingId} className="project__title">
            {project.title}
          </h3>
          <p className="project__tagline">{project.tagline}</p>
          <ul className="project__facts" aria-label="Datos del proyecto">
            <li>{project.context}</li>
            <li>{project.year}</li>
            {project.status && <li>{project.status}</li>}
          </ul>
        </header>

        {project.maintained && (
          <ul className="project__live" aria-label="Estado del proyecto">
            <li>
              <span className="project__live-dot" aria-hidden="true" />
              Mantenimiento activo
            </li>
            <li>
              <span className="project__live-dot" aria-hidden="true" />
              Actualizaciones activas
            </li>
          </ul>
        )}

        {project.description.map((p) => (
          <p key={p.slice(0, 40)} className="project__text">
            {p}
          </p>
        ))}

        <h4 className="project__subhead">Lo más destacado</h4>
        <ul className="project__highlights">
          {project.highlights.map((h) => (
            <li key={h.slice(0, 40)}>{h}</li>
          ))}
        </ul>

        <h4 className="project__subhead">Tecnologías</h4>
        <ul className="tags" aria-label={`Tecnologías de ${project.title}`}>
          {project.technologies.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className="project__links">
            {project.links.map((l) => (
              <a key={l.url} className="button button--primary" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="visually-hidden"> de {project.title} (se abre en otra pestaña)</span>
                <ExternalIcon />
              </a>
            ))}
          </div>
        )}

        {project.notice && <p className="project__notice">{project.notice}</p>}
      </div>
    </article>
  );
}

export function ExternalIcon() {
  return (
    <svg className="icon-external" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8a1.5 1.5 0 0 0 1.5-1.5V10M9 2h5v5M14 2 7.5 8.5" />
    </svg>
  );
}
