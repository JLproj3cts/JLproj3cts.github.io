import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lo fija el workflow de GitHub Pages: "/" para un repositorio <usuario>.github.io
// y "/<repositorio>/" para cualquier otro nombre.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
});
