import type { Profile } from '../types';

/*
 * Datos del perfil: presentación breve, tecnologías y contacto.
 * `npm test` comprueba que no haya teléfonos ni correos distintos del de contacto.
 */
export const profile: Profile = {
  handle: 'JLproj3cts',
  role: 'Desarrollador de Software',
  pitch:
    'Diseño, programo y publico productos web completos, de la base de datos a la interfaz, y los sigo manteniendo después.',
  about:
    'Técnico Superior en DAM y DAW, con especialización en videojuegos y realidad virtual y formándome en IA y Big Data. ' +
    'Me gusta construir proyectos completos, de la base de datos a la interfaz: frontend con React y TypeScript, ' +
    'APIs con Java, Spring Boot y Node.js, y datos bien modelados y probados.',
  skills: [
    { name: 'Lenguajes', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C#', 'C++', 'PHP', 'SQL', 'PL/SQL', 'HTML5', 'CSS3'] },
    { name: 'Frontend', items: ['React', 'Angular', 'jQuery', 'Bootstrap', 'Vite', 'PWA', 'Canvas', 'Diseño responsive'] },
    { name: 'Backend', items: ['Spring Boot', 'Node.js', 'Express', 'PHP', 'Maven', 'JDBC', 'API REST', 'MVC'] },
    { name: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'Oracle (SQL y PL/SQL)', 'MongoDB', 'SQLite', 'Flyway'] },
    { name: 'IA y Big Data', items: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Machine Learning', 'ETL', 'Sistemas de recomendación'] },
    { name: 'Videojuegos, XR y móvil', items: ['Unity', 'C#', 'C++', 'Realidad Virtual', 'Realidad Aumentada', 'Android Studio'] },
    { name: 'DevOps y herramientas', items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Cloudflare Pages y D1', 'Linux'] },
    { name: 'Testing y metodologías', items: ['Vitest', 'JUnit', 'Scrum', 'Metodologías ágiles'] },
    { name: 'IA generativa', items: ['Desarrollo asistido por IA (Claude Code, ChatGPT)', 'Prompt engineering'] },
  ],
  contact: {
    github: 'https://github.com/JLproj3cts',
    email: 'devJL.333@proton.me',
  },
};
