/** Captura de un proyecto. `src` es relativo a /public (p. ej. "projects/beatsonar/01-portada.webp"). */
export interface Screenshot {
  src: string;
  /** Texto alternativo: describe lo que se ve (accesibilidad y SEO). */
  alt: string;
}

export interface ProjectLink {
  label: string;
  /** Debe empezar por https:// */
  url: string;
}

export interface Project {
  /** Identificador único en minúsculas, sin espacios. Es también el nombre de su carpeta en public/projects/. */
  slug: string;
  title: string;
  /** Una línea: qué es el proyecto. */
  tagline: string;
  /** Contexto corto: «Proyecto personal», «Prácticas», «Trabajo de fin de curso»… */
  context: string;
  year: string;
  /** Estado o versión: «v1.1 · en desarrollo», «Publicado»… */
  status?: string;
  /** Uno o dos párrafos de descripción. */
  description: string[];
  /** Logros concretos y técnicos (lo que más mira quien selecciona). */
  highlights: string[];
  technologies: string[];
  /** La primera captura es la portada de la tarjeta. Puede estar vacía. */
  screenshots: Screenshot[];
  /** Demo, repositorio público, vídeo… Vacío si no hay nada público. */
  links: ProjectLink[];
  /** Aviso legal o de derechos que debe verse en la ficha. */
  notice?: string;
  /** El proyecto sigue vivo: muestra las etiquetas «Mantenimiento activo» y «Actualizaciones activas». */
  maintained?: boolean;
  /** Destacar el proyecto (se muestra más grande). */
  featured?: boolean;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Contact {
  /** URL del perfil de GitHub. */
  github: string;
  /** Correo de contacto. */
  email: string;
}

export interface Profile {
  /** Nombre público (usuario de GitHub). */
  handle: string;
  role: string;
  /** Una frase para la portada: qué hace y cómo trabaja. */
  pitch: string;
  /** Presentación breve (3-4 líneas) sin datos identificables. */
  about: string;
  skills: SkillGroup[];
  contact: Contact;
}
