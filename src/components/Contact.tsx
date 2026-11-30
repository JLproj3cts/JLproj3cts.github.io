import type { Contact as ContactData } from '../types';

export function Contact({ contact }: { contact: ContactData }) {
  return (
    <div className="contact">
      <p>¿Tienes una vacante o un proyecto en el que pueda encajar? Escríbeme y te respondo lo antes posible.</p>
      <ul className="contact__links">
        <li>
          <a className="button button--primary" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </li>
        <li>
          <a className="button" href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
