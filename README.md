# Cómo crear la web de tu negocio y conseguir clientes

Curso práctico y gratuito de **Academia Webgae** ([Webgae.com](https://webgae.com/)), desarrollado con **Astro**, **HTML semántico**, **CSS moderno (Tailwind v4)** y **JavaScript nativo**, preparado para publicación estática en **GitHub Pages**.

## Contenido incluido

- **12 módulos completos** en Markdown (`src/content/modulos/`), empezando por **Fundamentos para tener una web** (dominio, hosting, DNS, correo profesional, SSL, proveedores y propiedad de los servicios), cada uno con objetivos, teoría accesible, ejemplos de distintos sectores, actividad práctica, fuentes oficiales y autoevaluación interactiva con soluciones razonadas.
- **8 herramientas interactivas** en JavaScript nativo sin backend ni APIs externas (`src/components/tools/`).
- **11 recursos descargables** en formato Markdown (`.md`) y vista HTML imprimible/PDF (`src/lib/resources.ts` + `src/pages/descargas/[fileName].ts`).
- **Panel del alumno** y **Proyecto final** con 13 entregables y rúbrica, guardados localmente en `localStorage`.
- **Buscador nativo** alimentado por `search-index.json` generado en tiempo de compilación.
- **SEO técnico**: `<title>`, meta descripción, canonical, Open Graph, Twitter Card, datos estructurados JSON-LD, `robots.txt` y `sitemap.xml`.

## Comandos locales

```sh
npm install
npm run dev      # Inicia en http://0.0.0.0:3000
npm run build    # Genera la versión estática en ./dist/
npm run preview  # Previsualiza la compilación
```

## Despliegue en GitHub Pages

El repositorio configurado es `ximosa/curso-crear-la-web-de-tu-negocio` (`https://ximosa.github.io/curso-crear-la-web-de-tu-negocio/`).

- El archivo `.github/workflows/deploy.yml` ejecuta `DEPLOY_TARGET=gh-pages npm run build` para aplicar automáticamente la ruta base `/curso-crear-la-web-de-tu-negocio`.
- En desarrollo y previsualización local, la ruta base es `/`.
