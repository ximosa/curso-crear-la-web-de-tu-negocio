import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { withBase } from '../lib/url';
import { TOOLS } from '../lib/tools-data';
import { RESOURCES } from '../lib/resources';

export const GET: APIRoute = async () => {
  const modulos = (await getCollection('modulos')).sort((a, b) => a.data.order - b.data.order);

  const entries = [
    ...modulos.map((m) => ({
      kind: 'Módulo',
      meta: `${String(m.data.order).padStart(2, '0')} · ${m.data.duration}`,
      title: m.data.title,
      description: m.data.description,
      url: withBase(`/modulos/${m.id}/`),
      keywords: [
        m.data.phase,
        ...m.data.objectives,
        ...m.data.keyTakeaways,
        m.body?.slice(0, 1200) || '',
      ].join(' '),
    })),
    ...TOOLS.map((t) => ({
      kind: 'Herramienta',
      meta: t.category,
      title: t.title,
      description: t.summary,
      url: withBase(`/herramientas/${t.slug}/`),
      keywords: `${t.title} ${t.category} herramienta interactiva plantilla`,
    })),
    ...RESOURCES.map((r) => ({
      kind: 'Recurso',
      meta: r.formatLabel,
      title: r.title,
      description: r.summary,
      url: withBase(`/recursos/${r.slug}/`),
      keywords: `${r.title} ${r.category} descargable plantilla checklist`,
    })),
    {
      kind: 'Proyecto final',
      meta: 'Entregable guiado',
      title: 'Proyecto final y rúbrica de evaluación',
      description: 'Plan completo de tu propia web comercial con autoguardado local y criterios de evaluación.',
      url: withBase('/proyecto-final/'),
      keywords: 'proyecto final rubrica evaluacion web negocio clientes',
    },
  ];

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
