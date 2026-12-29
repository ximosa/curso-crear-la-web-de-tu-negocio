/**
 * Utilidades para resolver rutas respetando la ruta base de Astro
 * (funciona tanto en '/' durante desarrollo como en '/curso-crear-la-web-de-tu-negocio/' en GitHub Pages).
 */
export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${cleanPath}` || '/';
}

export function absoluteUrl(path: string, site?: URL): string {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://webgae.com';
  return `${origin}${withBase(path)}`;
}

export const COURSE_META = {
  title: 'Cómo crear la web de tu negocio y conseguir clientes',
  shortTitle: 'La web de tu negocio',
  subtitle:
    'Aprende a diseñar una página web profesional, presentar tus servicios, generar confianza y convertir visitas en oportunidades comerciales.',
  brand: 'Academia Webgae',
  organization: 'Webgae.com',
  officialUrl: 'https://webgae.com/',
  locale: 'es_ES',
  lang: 'es-ES',
  repoUrl: 'https://github.com/ximosa/curso-crear-la-web-de-tu-negocio',
};

export const OFFICIAL_SOURCES = [
  {
    name: 'Google Search Central',
    url: 'https://developers.google.com/search',
    topic: 'SEO técnico, indexación y contenido útil',
  },
  {
    name: 'Google Business Profile',
    url: 'https://www.google.com/business/',
    topic: 'Visibilidad local, ficha de empresa y reseñas',
  },
  {
    name: 'Google Analytics 4',
    url: 'https://support.google.com/analytics/',
    topic: 'Medición de tráfico, eventos y conversiones',
  },
  {
    name: 'Google Search Console',
    url: 'https://search.google.com/search-console/about',
    topic: 'Rendimiento orgánico e inspección de URL',
  },
  {
    name: 'W3C WAI',
    url: 'https://www.w3.org/WAI/',
    topic: 'Iniciativa de accesibilidad web internacional',
  },
  {
    name: 'WCAG (W3C)',
    url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
    topic: 'Pautas de accesibilidad para el contenido web',
  },
  {
    name: 'Agencia Española de Protección de Datos (AEPD)',
    url: 'https://www.aepd.es/',
    topic: 'RGPD, consentimiento y cookies en España',
  },
  {
    name: 'Boletín Oficial del Estado (BOE)',
    url: 'https://www.boe.es/',
    topic: 'LSSI-CE y normativa española vigente',
  },
];
