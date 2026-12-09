/*
 * Tema claro u oscuro. La primera visita sigue la preferencia del sistema; si la persona pulsa el botón, su elección se
 * guarda en localStorage y manda en las visitas siguientes. El script de index.html aplica el tema antes de pintar la
 * página (sin destello); este módulo lo cambia después. Las dos partes deben usar la misma clave y los mismos colores.
 */
export type Theme = 'light' | 'dark';

export const THEME_KEY = 'theme';
const THEME_COLOR: Record<Theme, string> = { light: '#f5f4ef', dark: '#0f1216' };

export function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function applyTheme(theme: Theme, remember: boolean): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  if (!remember) return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Sin almacenamiento (modo privado estricto): el cambio vale para esta visita.
  }
}
