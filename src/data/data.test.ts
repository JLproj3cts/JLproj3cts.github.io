// Comprueba el archivo de proyectos y el perfil antes de publicar: campos, capturas, enlaces y privacidad.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { projects } from './projects';
import { profile } from './profile';

const publicDir = fileURLToPath(new URL('../../public/', import.meta.url));
const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');
const appSource = read('../App.tsx');
const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
/** Todo lo que se publica: los datos de la web y cada archivo de texto del repositorio (y los preparados para commit). */
const published: Record<string, string> = { 'datos de la web': JSON.stringify({ projects, profile }) };
for (const file of execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: repoRoot, encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && !/\.(webp|png|jpe?g|ico)$/i.test(f) && f !== 'package-lock.json')) {
  if (existsSync(repoRoot + file)) published[file] = readFileSync(repoRoot + file, 'utf8');
}

/*
 * Términos que nunca deben publicarse (nombres, lugares, organizaciones…). La lista vive en privacidad.local.json,
 * que no se sube al repositorio: si estuviera aquí, el propio test publicaría esos datos.
 * Formato: { "terminosProhibidos": ["…", "…"] }. Sin ese archivo (por ejemplo, en CI) estas comprobaciones se omiten.
 */
const localPrivacyFile = fileURLToPath(new URL('../../privacidad.local.json', import.meta.url));
const FORBIDDEN: string[] = existsSync(localPrivacyFile)
  ? (JSON.parse(readFileSync(localPrivacyFile, 'utf8')) as { terminosProhibidos: string[] }).terminosProhibidos
  : [];
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

describe('projects.ts', () => {
  it('tiene slugs únicos en minúsculas', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(projects.map((p) => [p.title, p] as const))('%s: campos obligatorios rellenos', (_, p) => {
    for (const field of [p.title, p.tagline, p.context, p.year]) expect(field.trim()).not.toBe('');
    expect(p.description.length).toBeGreaterThan(0);
    expect(p.highlights.length).toBeGreaterThan(0);
    expect(p.technologies.length).toBeGreaterThan(0);
  });

  it.each(projects.map((p) => [p.title, p] as const))('%s: las capturas existen y tienen texto alternativo', (_, p) => {
    for (const shot of p.screenshots) {
      expect(shot.src, 'la ruta no debe empezar por /').not.toMatch(/^\//);
      expect(shot.src.startsWith(`projects/${p.slug}/`), `${shot.src} debe estar en projects/${p.slug}/`).toBe(true);
      expect(existsSync(publicDir + shot.src), `falta public/${shot.src}`).toBe(true);
      expect(shot.alt.trim().length, `${shot.src} sin texto alternativo`).toBeGreaterThan(5);
    }
  });

  it.each(projects.map((p) => [p.title, p] as const))('%s: los enlaces son https', (_, p) => {
    for (const l of p.links) expect(l.url).toMatch(/^https:\/\//);
  });

  it('PokeZukan muestra el aviso de derechos completo', () => {
    const pz = projects.find((p) => p.slug === 'pokezukan');
    expect(pz?.notice).toBe(
      'Proyecto no oficial y sin ánimo de lucro. Pokémon © Nintendo / Creatures / GAME FREAK / The Pokémon Company',
    );
  });
});

describe('privacidad', () => {
  const text = JSON.stringify({ projects, profile });

  it('se firma como JLproj3cts', () => {
    expect(profile.handle).toBe('JLproj3cts');
  });

  it.skipIf(FORBIDDEN.length === 0).each(Object.entries(published))('%s: sin términos prohibidos', (_, content) => {
    for (const term of FORBIDDEN) {
      // No se muestra el término en el mensaje para que no acabe en logs públicos de CI.
      const found = new RegExp(`(?<!\\p{L})${escapeRegExp(term)}(?!\\p{L})`, 'iu').test(content);
      expect(found, `aparece el término prohibido n.º ${FORBIDDEN.indexOf(term) + 1}`).toBe(false);
    }
  });

  it('no hay teléfonos', () => {
    expect(text).not.toMatch(/(\+34[\s-]?)?\b[6789]\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/);
  });

  it('el contacto es solo GitHub y el correo de proyectos', () => {
    expect(Object.keys(profile.contact).sort()).toEqual(['email', 'github']);
    expect(profile.contact.github).toBe('https://github.com/JLproj3cts');
    expect(profile.contact.email).toBe('devJL.333@proton.me');
  });

  it('el único correo de los datos es el de proyectos', () => {
    const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) ?? [];
    expect(emails.filter((e) => e !== profile.contact.email)).toEqual([]);
  });

  it('«Sobre mí» es breve (3-4 líneas)', () => {
    expect(profile.about.length).toBeGreaterThan(80);
    expect(profile.about.length).toBeLessThanOrEqual(420);
  });

  it('el pie lleva el copyright exacto', () => {
    expect(appSource).toContain('© 2026 JLproj3cts. Todos los derechos reservados.');
  });
});
