import type { Contact as ContactData } from '../types';
import { ExternalIcon } from './ProjectCard';

export function Contact({ contact }: { contact: ContactData }) {
  return (
    <div className="contact">
      <p className="contact__lede">
        ¿Tienes una vacante o un proyecto en el que pueda encajar? Escríbeme y te respondo lo antes posible.
      </p>
      <a className="contact__email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <p className="contact__alt">
        Mi código y mi actividad, en{' '}
        <a href={contact.github} target="_blank" rel="noopener noreferrer">
          GitHub
          <span className="visually-hidden"> (se abre en otra pestaña)</span>
          <ExternalIcon />
        </a>
      </p>
    </div>
  );
}
