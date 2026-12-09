import type { Project } from '../types';
import { asset } from '../lib/asset';

interface Props {
  project: Project;
  onOpenImage: (project: Project, index: number) => void;
}

export function ProjectCard({ project, onOpenImage }: Props) {
  const [cover, ...rest] = project.screenshots;
  const headingId = `project-${project.slug}`;

  return (
    <article className={`project${project.featured ? ' project--featured' : ''}`} aria-labelledby={headingId}>
      <div className="project__media">
        <div className="project__gallery">
          {cover ? (
            <button type="button" className="project__cover" onClick={() => onOpenImage(project, 0)}>
              <img src={asset(cover.src)} alt={cover.alt} loading="lazy" decoding="async" width={1500} height={1000} />
              <span className="project__zoom">Ver capturas ({project.screenshots.length})</span>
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
        <p className="project__meta">
          {project.context} · {project.year}
          {project.status && <> · {project.status}</>}
        </p>
        <h3 id={headingId} className="project__title">
          {project.title}
        </h3>
        <p className="project__tagline">{project.tagline}</p>
        {project.maintained && (
          <ul className="project__live" aria-label="Estado del proyecto">
            <li>
              <span className="project__live-dot" aria-hidden="true" />
              Mantenimiento activo
            </li>
            <li>
              <span className="project__live-dot project__live-dot--updates" aria-hidden="true" />
              Actualizaciones activas
            </li>
          </ul>
        )}

        {project.description.map((p) => (
          <p key={p.slice(0, 40)} className="project__text">
            {p}
          </p>
        ))}

        <ul className="project__highlights">
          {project.highlights.map((h) => (
            <li key={h.slice(0, 40)}>{h}</li>
          ))}
        </ul>

        <ul className="chips" aria-label="Tecnologías">
          {project.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className="project__links">
            {project.links.map((l) => (
              <a key={l.url} className="button button--small" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}

        {project.notice && <p className="project__notice">{project.notice}</p>}
      </div>
    </article>
  );
}
