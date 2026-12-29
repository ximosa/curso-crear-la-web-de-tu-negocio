// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages =
  process.env.GITHUB_ACTIONS === 'true' || process.env.DEPLOY_TARGET === 'gh-pages';

// Repositorio confirmado: ximosa/curso-crear-la-web-de-tu-negocio
// En GitHub Pages se despliega en https://ximosa.github.io/curso-crear-la-web-de-tu-negocio/
// En entorno local/preview se sirve en / para evitar redirecciones 404.
export default defineConfig({
  site: isGitHubPages ? 'https://ximosa.github.io' : 'https://webgae.com',
  base: isGitHubPages ? '/curso-crear-la-web-de-tu-negocio' : '/',
  output: 'static',
  trailingSlash: 'always',
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});