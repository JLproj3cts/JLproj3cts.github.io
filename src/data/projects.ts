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
 * El orden de la lista es el orden en la web (también en el índice de la portada). `featured: true` hace la tarjeta
 * más grande y `maintained: true` muestra las etiquetas «Mantenimiento activo» y «Actualizaciones activas». Al final de
 * la lista se muestra siempre la tarjeta «Próximamente».
 *
 * PLANTILLA (cópiala sin los asteriscos):
 *
 *   {
 *     slug: 'mi-proyecto',
 *     title: 'Mi proyecto',
 *     tagline: 'Qué es, en una línea',
 *     context: 'Proyecto personal',
 *     year: '2027',
 *     status: 'v1.0, publicada',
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
    status: 'v1.20, publicada',
    featured: true,
    maintained: true,
    description: [
      'Enciclopedia Pokémon independiente que reúne en una sola web la Pokédex de todos los juegos principales, herramientas para jugar (calculadoras de daño y de captura, Shiny Hunting, Builder de equipos, tabla de tipos y comparador de hasta cuatro Pokémon) y una wiki de movimientos, habilidades, objetos, naturalezas, mecánicas, juegos y líderes, Alto Mando y campeones de cada liga.',
      'Su prioridad es la fiabilidad: cada dato procede de una fuente revisada, se importa en lotes trazables con la versión exacta de la fuente y solo se publica después de validarse. Si una fuente no tiene un dato, la web no lo muestra.',
    ],
    highlights: [
      'SPA con React 19, TypeScript estricto, Vite, React Router 7 y CSS Modules; 24 archivos de pruebas con Vitest para fórmulas, reglas de juego, filtros e idiomas.',
      'API REST con Java 25 y Spring Boot 4; PostgreSQL 18 con 27 migraciones Flyway, siete esquemas separados (procedencia, catálogos, enciclopedia, juegos, recursos, importación y publicación) y JDBC sin ORM.',
      'Pipeline de datos (ETL): importación por lotes trazables desde PokéAPI, Pokémon Wiki y WikiDex con la versión exacta de cada fuente; la API solo lee las vistas de publicación con lo validado, y las imágenes se guardan por su huella SHA-256.',
      'Calculadora de daño con la fórmula oficial de cada generación (I–IX y Pokémon Champions), sus redondeos y las 16 tiradas posibles.',
      'Shiny Hunting con la probabilidad real de cada juego y método (Amuleto Iris, Método Masuda, apariciones masivas…), contador, cronómetro y calendario de actividad.',
      'Publicada en Cloudflare: la enciclopedia se exporta como sitio estático y las cuentas usan Pages Functions y D1 en la UE, con contraseña derivada en el navegador (PBKDF2) y actualizaciones sin cortes con vuelta atrás automática.',
      'Buscador global (Ctrl K), vista rápida en la Pokédex, cuentas sincronizadas con amigos y clanes, panel de administración privado, interfaz en 16 variantes de idioma (i18n) y 42 temas visuales.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'React Router',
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
      { src: 'projects/pokezukan/01-pokedex.webp', alt: 'Pokédex con filtros por modo, tipo y orden, y paginación' },
      { src: 'projects/pokezukan/02-ficha.webp', alt: 'Ficha de Charizard con datos generales y pestañas de Pokédex, combate, evolución, movimientos y más' },
      {
        src: 'projects/pokezukan/03-calculadora-danio.webp',
        alt: 'Calculadora de daño: Garra Dragón de Garchomp contra Dragonite, con el porcentaje y los golpes para el KO',
      },
      {
        src: 'projects/pokezukan/04-shiny-hunting.webp',
        alt: 'Cacería shiny de Ralts con contador de encuentros, cronómetro, probabilidad acumulada y calendario de actividad',
      },
      { src: 'projects/pokezukan/05-lideres.webp', alt: 'Wiki de líderes de gimnasio de Escarlata y Púrpura, con medallas, tipos y equipos desplegables' },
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
    status: 'v1.5, publicada',
    featured: true,
    maintained: true,
    description: [
      'Web para descubrir música con un sonar: eliges un punto de partida (un artista, un género o tus propios gustos), lanzas un ping y el radar muestra todo lo que se le parece; cuanto más cerca del centro, más afinidad. Cada contacto suena al momento con una vista previa.',
      'Trabaja sobre el catálogo completo de Deezer y los 2.230 géneros de MusicBrainz sin base de datos propia de música, e incluye artistas y canciones del momento, fichas de artista con enlaces a cada plataforma de streaming, buscador global, reproductor con cola, preferencias con un árbol de géneros y cuentas opcionales con biblioteca, amistades y clanes.',
    ],
    highlights: [
      'Frontend en JavaScript con módulos nativos y sin dependencias: enrutado propio, radar animado con Canvas y sonido del sonar sintetizado con Web Audio API.',
      'Backend sin servidor con Cloudflare Pages Functions: puente hacia Deezer, MusicBrainz, Wikidata, Wikipedia y Apple con lista blanca de rutas, validación de parámetros y caché en el borde (de 1 hora a 1 semana según el dato).',
      'Nivel de popularidad calculado con datos públicos (seguidores de Deezer, canción más escuchada y artículos y visitas de Wikipedia) y enlaces a ocho plataformas de streaming, directos solo si están verificados con Wikidata o el código UPC de cada edición.',
      'Recomendación por afinidad a partir de artistas similares, subgéneros y las preferencias de cada persona, con géneros, artistas y canciones que se pueden marcar o bloquear.',
      'Árbol de 146 familias de géneros con nombres en español, generado por script a partir de datos abiertos de MusicBrainz y Wikidata.',
      'Cuentas sin correo sobre Cloudflare D1 (UE): contraseña derivada en el navegador (PBKDF2), código de recuperación, biblioteca sincronizada y Content Security Policy estricta; servidor local con el mismo código sobre SQLite y pruebas con node --test.',
    ],
    technologies: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Canvas',
      'Web Audio API',
      'Cloudflare Pages',
      'Cloudflare D1',
      'SQL',
      'SQLite',
      'Node.js',
      'API REST',
    ],
    screenshots: [
      { src: 'projects/beatsonar/01-sonar.webp', alt: 'Sonar del género jazz con sus subestilos como sectores y 90 artistas ordenados por afinidad' },
      { src: 'projects/beatsonar/02-portada.webp', alt: 'Portada de BeatSonar con el buscador de punto de partida y el radar animado' },
      { src: 'projects/beatsonar/03-sonar-artista.webp', alt: 'Sonar desde Daft Punk, con sus artistas similares y el porcentaje de afinidad de cada uno' },
      { src: 'projects/beatsonar/04-artista.webp', alt: 'Ficha de artista con canciones populares, enlaces a cada plataforma de streaming y acciones de seguir o bloquear' },
      { src: 'projects/beatsonar/05-preferencias.webp', alt: 'Preferencias: árbol de géneros por familias para marcar lo que gusta y lo que no' },
      { src: 'projects/beatsonar/06-del-momento.webp', alt: 'Artistas y canciones del momento, con su nivel de popularidad y reproducción inmediata' },
    ],
    links: [{ label: 'Ver la web', url: 'https://beatsonar.pages.dev' }],
    notice: 'Los títulos de canciones, los nombres de artistas y las imágenes que aparecen en las capturas pertenecen a sus titulares.',
  },
  {
    slug: 'drakonrol',
    title: 'DrakonRol',
    tagline: 'Mesa de rol en el navegador',
    context: 'Proyecto personal',
    year: '2026',
    status: 'v1.0, publicada',
    featured: true,
    maintained: true,
    description: [
      'Web para preparar y jugar partidas de rol de mesa: fichas de personaje que calculan modificadores, puntos de golpe y competencias; un editor de mapas con cuadrícula y generador de mazmorras, cuevas y regiones; un cuaderno de máster con capítulos, PNJ, encuentros, combate por turnos y diario de sesiones, y guías de reglas con dados que se tiran en la propia página.',
      'Admite 5E (con el contenido abierto del SRD 5.1) y Warhammer Fantasy, funciona sin conexión y está en 16 idiomas. Sin cuenta, todo se guarda en el navegador; con una cuenta opcional, se sincroniza entre dispositivos y se comparte con amistades y clanes.',
    ],
    highlights: [
      'SPA en JavaScript con módulos nativos y sin dependencias: enrutado propio, sistemas de juego como módulos intercambiables y fichas que recalculan al momento cada valor derivado.',
      'Editor de imagen sobre Canvas con pincel, formas, texto, sellos, regla, deshacer y rehacer, y cuadrícula cuadrada o hexagonal; generador procedural de mapas con semilla reproducible.',
      'Bandeja de dados con notación estándar (2d20kh1, ventaja y desventaja), siete estilos visuales y efectos animados; búsqueda global con Ctrl K y atajos de teclado.',
      'PWA instalable que funciona sin conexión con un service worker y guarda las creaciones en IndexedDB, con copias de seguridad en JSON e impresión de fichas.',
      'Cuentas sin correo sobre Cloudflare Pages Functions y D1 (UE): clave derivada en el navegador con PBKDF2-SHA256 (600.000 iteraciones), código de recuperación, amistades, clanes y moderación.',
      'Content Security Policy estricta, sin analítica ni recursos de terceros, fuentes autoalojadas e interfaz en 16 idiomas (i18n) con un JSON por idioma y comprobación automática de las traducciones.',
      'Servidor local que ejecuta el mismo código de la API sobre SQLite (node:sqlite) y pruebas con node --test de dados, cuentas, idiomas y caché sin conexión.',
    ],
    technologies: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Canvas',
      'IndexedDB',
      'Service Worker',
      'PWA',
      'i18n',
      'Cloudflare Pages',
      'Cloudflare D1',
      'SQL',
      'SQLite',
      'Node.js',
    ],
    screenshots: [
      { src: 'projects/drakonrol/01-inicio.webp', alt: 'Portada de DrakonRol con accesos a personajes, mapas, aventuras y reglas, y un d20 para tirar' },
      {
        src: 'projects/drakonrol/02-ficha.webp',
        alt: 'Ficha 5E de una paladina enana con características, puntos de golpe y glosario de raza y clase',
      },
      { src: 'projects/drakonrol/03-mapa.webp', alt: 'Editor de mapas con una mazmorra de diez salas generada a partir de una semilla' },
      { src: 'projects/drakonrol/04-combate.webp', alt: 'Combate por turnos del cuaderno de máster, con iniciativa, puntos de golpe y estados' },
      { src: 'projects/drakonrol/05-reglas-dados.webp', alt: 'Guía de reglas de 5E con la bandeja de dados abierta y una tirada con ventaja' },
      { src: 'projects/drakonrol/06-ajustes.webp', alt: 'Ajustes en tema oscuro con los temas de la web y los siete estilos de dados' },
    ],
    links: [{ label: 'Ver la web', url: 'https://drakonrol.pages.dev' }],
    notice:
      'El sistema «5E» usa material del SRD 5.1 de Wizards of the Coast (CC-BY-4.0). DrakonRol no está afiliado a Wizards of the Coast ni a Games Workshop.',
  },
];
