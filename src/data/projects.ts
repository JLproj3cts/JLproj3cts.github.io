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
 * El orden de la lista es el orden en la web. `featured: true` hace la tarjeta más grande y `maintained: true` muestra
 * las etiquetas «Mantenimiento activo» y «Actualizaciones activas». Al final de la lista se muestra siempre la tarjeta «Próximamente».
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
 *     maintained: true,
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
    status: 'v1.16 · publicada',
    featured: true,
    maintained: true,
    description: [
      'Enciclopedia Pokémon independiente que reúne en una sola web la Pokédex de todos los juegos principales, herramientas para jugar (calculadora de daño y de captura, Shiny Hunting, Builder de equipos, tabla de tipos y comparador) y una wiki de movimientos, habilidades, objetos, naturalezas, mecánicas, juegos y líderes de cada liga.',
      'Su prioridad es la fiabilidad: cada dato procede de una fuente revisada, se importa en lotes trazables con la versión exacta de la fuente y solo se publica después de validarse. Si una fuente no tiene un dato, la web no lo muestra.',
    ],
    highlights: [
      'SPA con React 19, TypeScript estricto, Vite, React Router y CSS Modules; pruebas unitarias con Vitest.',
      'API REST con Java 25 y Spring Boot 4; PostgreSQL 18 con migraciones Flyway y JDBC sin ORM.',
      'Pipeline de datos (ETL): importación por lotes trazables desde PokéAPI y wikis, validación y publicación solo de datos verificados mediante vistas de publicación separadas.',
      'Calculadora de daño con la fórmula oficial de cada generación (I–IX y Pokémon Champions), sus redondeos y las 16 tiradas posibles.',
      'Publicada en Cloudflare: la enciclopedia se exporta como sitio estático y las cuentas usan Pages Functions y D1 en la UE, con contraseña derivada en el navegador (PBKDF2) y actualizaciones sin cortes con vuelta atrás automática.',
      'Cuentas sincronizadas, amigos y clanes, panel de administración privado, interfaz en 16 variantes de idioma (i18n) y 42 temas visuales.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Vitest',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Flyway',
      'Maven',
      'Node.js',
      'Cloudflare Pages',
      'Cloudflare D1',
    ],
    screenshots: [
      { src: 'projects/pokezukan/01-pokedex.webp', alt: 'Pokédex con filtros por modo, tipo y orden, y paginación configurable' },
      { src: 'projects/pokezukan/02-ficha.webp', alt: 'Ficha de Charizard con pestañas de resumen, Pokédex, combate, evolución, movimientos y más' },
      {
        src: 'projects/pokezukan/03-calculadora-danio.webp',
        alt: 'Calculadora de daño: Garra Dragón de Garchomp contra Dragonite, con el porcentaje, los golpes para el KO y las 16 tiradas',
      },
      { src: 'projects/pokezukan/04-lideres.webp', alt: 'Wiki de líderes de gimnasio por juego, con medallas, tipos y equipos desplegables' },
      { src: 'projects/pokezukan/05-tipos.webp', alt: 'Tabla de efectividad de tipos de la generación IX' },
      { src: 'projects/pokezukan/06-temas.webp', alt: 'Ajustes con los temas visuales inspirados en cada juego, en modo día y noche' },
    ],
    links: [{ label: 'Ver la web', url: 'https://pokeshirube.pages.dev' }],
    notice: 'Proyecto no oficial y sin ánimo de lucro. Pokémon © Nintendo / Creatures / GAME FREAK / The Pokémon Company',
  },
  {
    slug: 'beatsonar',
    title: 'BeatSonar',
    tagline: 'Descubrimiento musical con un sonar interactivo',
    context: 'Proyecto personal',
    year: '2026',
    status: 'v1.3 · publicada',
    featured: true,
    maintained: true,
    description: [
      'Web para descubrir música con un sonar: eliges un punto de partida (un artista, un género o tus propios gustos), lanzas un ping y el radar muestra todo lo que se le parece; cuanto más cerca del centro, más afinidad. Cada contacto suena al momento con una vista previa.',
      'Trabaja sobre el catálogo completo de Deezer y los 2.230 géneros de MusicBrainz sin base de datos propia de música, e incluye fichas de artista, buscador global, reproductor con cola, preferencias con un árbol de géneros y cuentas opcionales con amistades y clanes.',
    ],
    highlights: [
      'Frontend en JavaScript con módulos nativos y sin dependencias: enrutado propio, radar animado con Canvas y sonido del sonar sintetizado con Web Audio API.',
      'Backend sin servidor con Cloudflare Pages Functions: puente hacia Deezer y MusicBrainz con lista blanca de rutas, validación de parámetros y caché en el borde (de 1 hora a 1 semana según el dato).',
      'Recomendación por afinidad a partir de artistas similares, subgéneros y las preferencias de cada persona, con géneros, artistas y canciones que se pueden marcar o bloquear.',
      'Árbol de 146 familias de géneros con nombres en español, generado por script a partir de datos abiertos de MusicBrainz y Wikidata.',
      'Cuentas sin correo sobre Cloudflare D1 (UE): contraseña derivada en el navegador (PBKDF2), código de recuperación, biblioteca sincronizada, Content Security Policy estricta y pruebas automatizadas.',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Canvas', 'Web Audio API', 'Cloudflare Pages', 'Cloudflare D1', 'SQL', 'Node.js', 'API REST'],
    screenshots: [
      { src: 'projects/beatsonar/01-sonar.webp', alt: 'Sonar del género jazz con sus subestilos como sectores y los artistas ordenados por afinidad' },
      { src: 'projects/beatsonar/02-portada.webp', alt: 'Portada de BeatSonar con el buscador de punto de partida y el radar animado' },
      { src: 'projects/beatsonar/03-sonar-artista.webp', alt: 'Sonar desde un artista, con sus artistas similares y el porcentaje de afinidad de cada uno' },
      { src: 'projects/beatsonar/04-artista.webp', alt: 'Ficha de artista con canciones populares, discografía, todas las canciones y similares' },
      { src: 'projects/beatsonar/05-preferencias.webp', alt: 'Preferencias: árbol de géneros por familias para marcar lo que gusta y lo que no' },
      { src: 'projects/beatsonar/06-cuenta.webp', alt: 'Cuenta opcional sin correo ni datos personales, con código de recuperación' },
    ],
    links: [{ label: 'Ver la web', url: 'https://beatsonar.pages.dev' }],
    notice: 'Los títulos de canciones, los nombres de artistas y las imágenes que aparecen en las capturas pertenecen a sus titulares.',
  },
];
