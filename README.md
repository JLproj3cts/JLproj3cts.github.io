# Portfolio · JLproj3cts

Portfolio de desarrollo de software: una presentación breve, las tecnologías con las que trabajo y una selección de
proyectos con capturas, descripción técnica y stack.

**Web:** [https://jlproj3cts.github.io/](https://jlproj3cts.github.io/)

## Proyectos destacados

| Proyecto | Descripción | Stack principal |
| --- | --- | --- |
| [**PokeShirube**](https://pokeshirube.pages.dev) | Enciclopedia web full-stack con pipeline de datos trazable, calculadora de daño de todas las generaciones, cuentas, i18n (16 variantes de idioma) y 42 temas | React, TypeScript, Java, Spring Boot, PostgreSQL, Cloudflare |
| [**BeatSonar**](https://beatsonar.pages.dev) | Descubrimiento musical con un sonar interactivo sobre el catálogo de Deezer y los géneros de MusicBrainz, con cuentas opcionales | JavaScript, Canvas, Web Audio API, Cloudflare Pages y D1 |
| [**DrakonRol**](https://drakonrol.pages.dev) | Mesa de rol en el navegador: fichas automáticas, editor y generador de mapas, cuaderno de máster con combate por turnos, reglas y dados, sin conexión y en 16 idiomas | JavaScript, Canvas, IndexedDB, PWA, Cloudflare Pages y D1 |

## Tecnologías

- **React 19** y **TypeScript** (modo estricto), empaquetado con **Vite**
- **CSS** propio sin frameworks, con diseño adaptable y modo claro/oscuro: sigue al sistema y se puede cambiar con un botón que recuerda la elección
- Tipografías **Bricolage Grotesque** e **IBM Plex Sans** (SIL Open Font License 1.1), autoalojadas mediante Fontsource: se sirven desde el propio dominio, sin servicios externos
- **Vitest** para validar el contenido: campos obligatorios, capturas existentes, enlaces y privacidad
- **GitHub Actions** + **GitHub Pages** para compilar, probar y publicar en cada push a `main`
- **sharp** para convertir las capturas a WebP

## Ejecutar en local

Requisitos: Node.js 20 o superior.

```bash
git clone https://github.com/JLproj3cts/JLproj3cts.github.io.git
cd JLproj3cts.github.io
npm install
npm run dev        # http://localhost:5173
```

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm test` | Tests del contenido |
| `npm run build` | Comprobación de tipos y compilación en `dist/` |
| `npm run preview` | Sirve la compilación de `dist/` |
| `npm run images` | Convierte a WebP las capturas PNG/JPG de `public/projects/` |

## Añadir un proyecto

Los proyectos se definen como datos en [`src/data/projects.ts`](src/data/projects.ts); no hace falta tocar componentes ni
estilos.

1. Coloca las capturas en `public/projects/<slug>/` (por ejemplo, `01-inicio.png`) y conviértelas con
   `npm run images -- --delete`.
2. Copia la plantilla comentada al principio de `projects.ts`, añádela a la lista y rellena sus campos
   (título, descripción, logros, tecnologías, capturas y enlaces).
3. Ejecuta `npm test` y `npm run dev` para comprobarlo.

El orden de la lista es el orden en la web, y `featured: true` muestra el proyecto a ancho completo.

## Estructura

```
src/
  data/projects.ts    Proyectos (único archivo para añadir o editar proyectos)
  data/profile.ts     Presentación, tecnologías y contacto
  components/         Tarjeta de proyecto, visor de capturas y contacto
public/projects/      Capturas de cada proyecto, en WebP
scripts/              Conversión de imágenes y utilidades de desarrollo
```

## Licencia y derechos

© 2026 JLproj3cts. Todos los derechos reservados. El código se muestra con fines de consulta; no se concede licencia de
uso, copia ni distribución.

Las capturas pueden incluir material de terceros, atribuido en la ficha de cada proyecto. PokeShirube es un proyecto no
oficial y sin ánimo de lucro; Pokémon © Nintendo / Creatures / GAME FREAK / The Pokémon Company.
