import type { Project } from '../types';

/*
 * ─── PROYECTOS DEL PORTFOLIO ──────────────────────────────────────────────────────────────────────
 * Este es el ÚNICO archivo que hay que editar para añadir, quitar o reordenar proyectos.
 *
 * Para añadir uno nuevo:
 *   1. Copia las capturas (PNG o JPG) en public/projects/<slug>/ y ejecuta `npm run images`
 *      (las convierte a WebP y las reduce; luego puedes borrar los PNG).
 *   2. Copia el bloque PLANTILLA de abajo, pégalo en la lista y rellénalo.
 *   3. `npm test` comprueba que no falta nada (capturas, enlaces, datos personales). Después, commit y push.
 *
 * El orden de la lista es el orden en la web. `featured: true` hace la tarjeta más grande.
 *
 * PLANTILLA (cópiala sin los asteriscos):
 *
 *   {
 *     slug: 'mi-proyecto',
 *     title: 'Mi proyecto',
 *     tagline: 'Qué es, en una línea',
 *     context: 'Proyecto personal',
 *     year: '2027',
 *     status: 'v1.0',
 *     description: ['Párrafo que explica el problema que resuelve y qué hace.'],
 *     highlights: ['Logro técnico concreto 1', 'Logro técnico concreto 2'],
 *     technologies: ['React', 'TypeScript'],
 *     screenshots: [{ src: 'projects/mi-proyecto/01-inicio.webp', alt: 'Pantalla de inicio' }],
 *     links: [{ label: 'Demo', url: 'https://...' }, { label: 'Código', url: 'https://github.com/JLproj3cts/...' }],
 *   },
 * ──────────────────────────────────────────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    slug: 'pokezukan',
    title: 'PokeShirube',
    tagline: 'Enciclopedia web full-stack',
    context: 'Proyecto personal',
    year: '2026',
    status: 'v1.9 · publicada',
    featured: true,
    description: [
      'Enciclopedia Pokémon independiente que reúne en una sola web la Pokédex de todos los juegos principales, herramientas para jugar (Shiny Hunting, Builder de equipos, calculadora de captura, tabla de tipos y comparador) y una wiki de movimientos, habilidades, objetos, naturalezas, juegos y ligas.',
      'Su prioridad es la fiabilidad: cada dato procede de una fuente revisada, se importa en lotes trazables con la versión exacta de la fuente y solo se publica después de validarse. Si una fuente no tiene un dato, la web no lo muestra.',
    ],
    highlights: [
      'SPA con React 19, TypeScript estricto, Vite y React Router; pruebas unitarias con Vitest.',
      'API REST con Java 25 y Spring Boot 4; PostgreSQL 18 con migraciones Flyway y JDBC sin ORM.',
      'Pipeline de datos (ETL): importación por lotes trazables desde PokéAPI y wikis, validación y publicación solo de datos verificados mediante vistas de publicación separadas.',
      'Cuentas de usuario sincronizadas, amigos y clanes, panel de administración privado, interfaz en 11 idiomas (i18n) y 42 temas visuales.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Vitest', 'Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Maven', 'Node.js'],
    screenshots: [
      { src: 'projects/pokezukan/01-pokedex.webp', alt: 'Pokédex con filtros por modo, tipo y orden, y paginación configurable' },
      { src: 'projects/pokezukan/02-ficha.webp', alt: 'Ficha de un Pokémon con pestañas de resumen, combate, evolución, movimientos y más' },
      { src: 'projects/pokezukan/03-lideres.webp', alt: 'Wiki de líderes de gimnasio por juego, con medallas, tipos y equipos desplegables' },
      { src: 'projects/pokezukan/04-comparador.webp', alt: 'Comparador de hasta cuatro Pokémon con estadísticas base y diferencias' },
      { src: 'projects/pokezukan/05-shiny.webp', alt: 'Shiny Hunting: Pokédex variocolor por juego, encuentros y registro' },
      { src: 'projects/pokezukan/06-tipos.webp', alt: 'Tabla de efectividad de tipos por generación' },
    ],
    links: [{ label: 'Ver la web', url: 'https://pokeshirube.pages.dev' }],
    codeNote: 'Repositorio privado: código disponible bajo petición.',
    notice: 'Proyecto no oficial y sin ánimo de lucro. Pokémon © Nintendo / Creatures / GAME FREAK / The Pokémon Company',
  },
  {
    slug: 'beatsonar',
    title: 'BeatSonar',
    tagline: 'Red social de descubrimiento musical',
    context: 'Proyecto personal',
    year: '2026',
    status: 'v1.1',
    featured: true,
    description: [
      'Web donde cada persona guarda sus preferencias musicales con mucho detalle (géneros, subgéneros, tipo de beat, tempo, vibra y época) y lanza «pings» de sonar para descubrir canciones que encajan con sus gustos.',
      'Incluye búsqueda de canciones y artistas, amigos con compatibilidad musical, clanes con su propio sonar y panel de administración, todo preparado para producción con medidas de seguridad y privacidad.',
    ],
    highlights: [
      'Aplicación web full-stack con Node.js, Express y SQLite: red social con amigos, clanes con roles, privacidad por usuario y panel de administración.',
      'Sistema de recomendación basado en contenido que cruza las preferencias de cada usuario con un catálogo etiquetado de 541 canciones y 21 géneros.',
      'Visualización interactiva en tiempo real con Canvas y sonido de sonar sintetizado con Web Audio API.',
      'Seguridad (2FA/TOTP, scrypt, AES-256-GCM, CSP, CSRF) y cumplimiento RGPD; despliegue con Docker, Caddy y Cloudflare Tunnel; 26 tests automatizados.',
    ],
    technologies: ['JavaScript', 'Node.js', 'Express', 'SQLite', 'Canvas', 'Web Audio API', 'Docker', 'Docker Compose', 'Git'],
    screenshots: [
      { src: 'projects/beatsonar/01-portada.webp', alt: 'Portada de BeatSonar con el radar de sonar animado' },
      { src: 'projects/beatsonar/02-sonar.webp', alt: 'Sonar con las canciones detectadas según las preferencias del usuario' },
      { src: 'projects/beatsonar/03-sonar-artista.webp', alt: 'Modo «Sonar con este artista» buscando canciones con un ADN musical parecido' },
      { src: 'projects/beatsonar/04-preferencias.webp', alt: 'Calibración de preferencias musicales por género con vista previa en vivo' },
      { src: 'projects/beatsonar/05-cuenta.webp', alt: 'Ajustes de cuenta: privacidad, verificación en dos pasos y exportación de datos' },
      { src: 'projects/beatsonar/06-admin.webp', alt: 'Panel de administración con métricas de usuarios, actividad y seguridad' },
    ],
    links: [],
    codeNote: 'Repositorio privado: código disponible bajo petición.',
    notice: 'Los títulos de canciones y nombres de artistas que aparecen en las capturas pertenecen a sus titulares.',
  },
];
