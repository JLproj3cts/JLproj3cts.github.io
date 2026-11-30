/** Ruta a un archivo de /public que funciona tanto en la raíz del dominio como en un subdirectorio de GitHub Pages. */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
