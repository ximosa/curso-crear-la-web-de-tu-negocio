export interface ToolDefinition {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  category: string;
  duration: string;
  summary: string;
  relatedModule: string;
}

export const TOOLS: ToolDefinition[] = [
  {
    slug: 'generador-estructura-web',
    order: 1,
    title: 'Generador de estructura web',
    shortTitle: 'Estructura web',
    category: 'Planificación',
    duration: '5 min',
    summary: 'Elige tu sector y tipo de actividad para obtener un mapa de páginas y secciones recomendado.',
    relatedModule: '03-paginas-necesita-tu-negocio',
  },
  {
    slug: 'generador-propuesta-valor',
    order: 2,
    title: 'Generador de propuesta de valor',
    shortTitle: 'Propuesta de valor',
    category: 'Estrategia',
    duration: '5 min',
    summary: 'Construye y edita un mensaje claro combinando tu negocio, cliente ideal, problema y diferenciación.',
    relatedModule: '04-pagina-de-inicio',
  },
  {
    slug: 'generador-textos-web',
    order: 3,
    title: 'Generador de textos para la web',
    shortTitle: 'Textos web',
    category: 'Redacción',
    duration: '8 min',
    summary: 'Redacta titular, subtítulo, descripción comercial de servicios y llamadas a la acción con plantillas guiadas.',
    relatedModule: '05-presentar-servicios',
  },
  {
    slug: 'laboratorio-llamadas-accion',
    order: 4,
    title: 'Laboratorio de llamadas a la acción',
    shortTitle: 'Laboratorio CTA',
    category: 'Conversión',
    duration: '6 min',
    summary: 'Compara textos, objetivos y ubicaciones de botones para detectar cuál reduce fricción y genera más respuestas.',
    relatedModule: '07-llamadas-a-la-accion',
  },
  {
    slug: 'evaluador-confianza',
    order: 5,
    title: 'Evaluador de confianza',
    shortTitle: 'Confianza',
    category: 'Credibilidad',
    duration: '5 min',
    summary: 'Revisa mediante un checklist interactivo los elementos que transmiten seguridad antes de contactar.',
    relatedModule: '06-generar-confianza',
  },
  {
    slug: 'simulador-pagina-inicio',
    order: 6,
    title: 'Simulador de página de inicio',
    shortTitle: 'Simulador inicio',
    category: 'Arquitectura',
    duration: '6 min',
    summary: 'Reordena las secciones de tu portada y comprueba cómo afecta la secuencia a la claridad comercial.',
    relatedModule: '04-pagina-de-inicio',
  },
  {
    slug: 'evaluador-formularios',
    order: 7,
    title: 'Evaluador de formularios',
    shortTitle: 'Formularios',
    category: 'Captación',
    duration: '5 min',
    summary: 'Analiza los campos, longitud, claridad y privacidad de tu formulario para eliminar obstáculos innecesarios.',
    relatedModule: '07-llamadas-a-la-accion',
  },
  {
    slug: 'auditoria-comercial-web',
    order: 8,
    title: 'Auditoría comercial web',
    shortTitle: 'Auditoría final',
    category: 'Diagnóstico',
    duration: '10 min',
    summary: 'Obtén una puntuación orientativa por áreas, carencias detectadas y un plan priorizado de mejoras.',
    relatedModule: '12-proyecto-final',
  },
];
