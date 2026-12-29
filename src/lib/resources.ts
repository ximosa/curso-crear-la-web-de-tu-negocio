export interface ResourceDefinition {
  slug: string;
  order: number;
  title: string;
  category: string;
  fileName: string;
  formatLabel: string;
  summary: string;
  moduleSlug: string;
  contentMarkdown: string;
}

export const RESOURCES: ResourceDefinition[] = [
  {
    slug: 'checklist-fundamentos-propiedad',
    order: 0,
    title: 'Checklist de fundamentos y propiedad web',
    category: 'Fundamentos',
    fileName: '00-checklist-fundamentos-propiedad.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Ficha práctica para inventariar dominio, hosting, DNS, correo profesional, SSL, renovaciones y titularidad legal de tus cuentas.',
    moduleSlug: '01-fundamentos-tener-una-web',
    contentMarkdown: `# Checklist de fundamentos y propiedad web

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

Utiliza esta hoja para asegurarte de que **todos los servicios esenciales de tu web están bajo tu control** antes de empezar el diseño o cambiar de proveedor.

## 1. Inventario de activos y titularidad
| Servicio | Proveedor actual | Titular legal (tu nombre/empresa) | Correo administrador | Precio renovación / año | Fecha renovación | 2FA activo |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| Dominio principal | | | | | | [ ] |
| Dominio secundario (opcional) | | | | | | [ ] |
| Hosting / alojamiento | | | | | | [ ] |
| Correo profesional | | | | | | [ ] |
| Google Business Profile | | | | | | [ ] |
| Google Search Console | | | | | | [ ] |
| Google Analytics (si aplica) | | | | | | [ ] |
| Gestor web / repositorio | | | | | | [ ] |

## 2. Revisión de DNS y seguridad básica
- [ ] El dominio apunta correctamente al hosting actual (registros \`A\` o \`CNAME\`).
- [ ] Los registros \`MX\` de correo están documentados antes de cualquier cambio técnico.
- [ ] El correo tiene configurados SPF, DKIM y DMARC para evitar caer en spam.
- [ ] El certificado SSL/HTTPS está activo y se renueva automáticamente.
- [ ] \`http://\` redirige correctamente a \`https://\` y se usa una sola versión (con o sin \`www\`).

## 3. Reglas al trabajar con proveedores o agencias
- [ ] El dominio y el hosting se pagan con tus datos fiscales y están registrados a tu nombre.
- [ ] El diseñador o agencia trabaja mediante usuario delegado o permiso técnico, no como propietario único.
- [ ] Conoces el precio real del **segundo año** (renovación), no solo la promoción de bienvenida.
- [ ] Sabes con qué frecuencia se hacen copias de seguridad y cómo restaurarlas.
- [ ] Tienes una copia fuera del navegador de este inventario y de las claves en un gestor de contraseñas seguro.
`,
  },
  {
    slug: 'plantilla-planificacion-web',
    order: 1,
    title: 'Plantilla de planificación web',
    category: 'Estrategia',
    fileName: '01-plantilla-planificacion-web.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Documento maestro para definir objetivos, cliente ideal, competencia y alcance antes de crear la web.',
    moduleSlug: '02-funcion-comercial-web',
    contentMarkdown: `# Plantilla de planificación web para negocios

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

## 1. Datos básicos del negocio
- **Nombre comercial:**
- **Actividad principal:**
- **Ciudad o zona geográfica de actuación:**
- **Tipo de web adecuada:** [ ] Web corporativa  [ ] Landing page  [ ] Tienda online  [ ] Web con reservas
- **Contacto principal que gestionará solicitudes:**

## 2. Objetivo comercial principal
Define una sola acción prioritaria que quieras que realice el visitante:
- [ ] Solicitar presupuesto
- [ ] Reservar cita o mesa
- [ ] Llamar por teléfono
- [ ] Escribir por WhatsApp o formulario
- [ ] Comprar un producto

**Objetivo concreto (qué éxito esperas medir cada mes):**
> Ejemplo didáctico: «Conseguir solicitudes cualificadas de revisión bucodental en el barrio de Salamanca con formulario completado o reserva online».

## 3. Cliente ideal (buyer persona realista)
- **Perfil principal:** (particular / familia / pyme / responsable de compras)
- **Situación en la que te busca:**
- **Problema o necesidad concreta:**
- **Objeciones habituales antes de contactar:** (precio, plazo, confianza, cercanía, garantías)
- **Cómo suele buscarte en Internet:** (frases reales que escribiría en Google)

## 4. Análisis rápido de 3 competidores directos
| Competidor | Qué hace bien | Qué explica mal o le falta | Cómo te diferenciarás |
| :--- | :--- | :--- | :--- |
| Competidor 1 | | | |
| Competidor 2 | | | |
| Competidor 3 | | | |

## 5. Propuesta comercial en una frase
> Ayudo a **[cliente ideal]** a **[resultado o solución concreta]** mediante **[tu servicio y diferenciación real]**.

## 6. Inventario inicial de materiales
- [ ] Logotipo en buena calidad (SVG o PNG transparente)
- [ ] Fotografías propias del local, equipo o trabajos (mínimo 6–10)
- [ ] Descripción revisada de cada servicio principal
- [ ] Testimonios reales y autorizados por clientes (o reseñas verificables)
- [ ] Datos fiscales y legales para el aviso legal (LSSI-CE) y privacidad (RGPD)
- [ ] Teléfono, correo, horario y dirección postal confirmados

## 7. Calendario orientativo de ejecución
- **Semana 1:** Estrategia, objetivo y arquitectura de páginas.
- **Semana 2:** Redacción de portada, servicios y textos de confianza.
- **Semana 3:** Fotografías, formularios, páginas legales y revisión móvil.
- **Semana 4:** Revisión SEO local, analítica con consentimiento y publicación.
`,
  },
  {
    slug: 'plantilla-arquitectura-paginas',
    order: 2,
    title: 'Plantilla de arquitectura de páginas',
    category: 'Estructura',
    fileName: '02-plantilla-arquitectura-paginas.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Mapa de URLs, menú principal, enlaces internos y relación entre páginas para evitar webs confusas.',
    moduleSlug: '03-paginas-necesita-tu-negocio',
    contentMarkdown: `# Plantilla de arquitectura de páginas

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

## Reglas básicas antes de rellenar la tabla
1. Limita el menú principal a **5–6 enlaces claros** como máximo.
2. Usa **URLs cortas, descriptivas y en minúsculas** (sin tildes ni guiones bajos).
3. Asigna **un objetivo comercial claro** a cada página.
4. Ninguna página importante debería quedar a más de **3 clics** desde la portada.

## Mapa de páginas de tu negocio
| Página | URL propuesta | Nivel en el menú | Objetivo principal | Llamada a la acción (CTA) | Enlaza hacia |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Inicio | \`/\` | Principal | Explicar qué haces, para quién y orientar al visitante | Solicitar presupuesto / Reservar | Servicios, Casos, Contacto |
| Servicios (índice) | \`/servicios/\` | Principal | Resumir todas las áreas de trabajo | Ver cada servicio | Servicios individuales |
| Servicio 1 | \`/servicios/nombre-servicio-1/\` | Submenú | Resolver dudas y captar interés en este servicio | Pedir presupuesto de este servicio | Casos relacionados, Contacto |
| Servicio 2 | \`/servicios/nombre-servicio-2/\` | Submenú | Resolver dudas y captar interés en este servicio | Pedir presupuesto de este servicio | FAQ, Contacto |
| Sobre nosotros | \`/sobre-nosotros/\` | Principal | Generar cercanía, historia y credibilidad | Conocer al equipo / Contactar | Proyectos, Contacto |
| Trabajos / Casos | \`/proyectos/\` | Principal | Demostrar experiencia con hechos verificables | Pedir un proyecto similar | Contacto |
| Preguntas frecuentes | \`/preguntas-frecuentes/\` | Secundario / Pie | Responder objeciones antes de contactar | Resolver duda por teléfono / formulario | Servicios, Contacto |
| Contacto | \`/contacto/\` | Principal / Botón | Facilitar llamada, dirección y formulario | Enviar solicitud | Confirmación (\`/gracias/\`) |
| Blog / Recursos | \`/blog/\` (opcional) | Secundario | Responder dudas reales de clientes | Leer guía y visitar servicio | Servicios |
| Aviso legal | \`/aviso-legal/\` | Pie de página | Cumplimiento informativo (LSSI-CE cuando aplique) | — | Privacidad |
| Política de privacidad | \`/politica-de-privacidad/\` | Pie de página | Información de tratamiento de datos (RGPD) | — | Contacto |
| Política de cookies | \`/politica-de-cookies/\` | Pie de página | Información y gestión de cookies no técnicas | Configurar cookies | — |

## Revisión rápida de coherencia
- [ ] ¿Se entiende qué hace la empresa sin abrir ningún submenú?
- [ ] ¿Los nombres del menú usan palabras que entiende el cliente (no jerga interna)?
- [ ] ¿El pie de página contiene enlaces legales y datos de contacto completos?
- [ ] ¿Existe una página de agradecimiento o confirmación tras enviar el formulario?
`,
  },
  {
    slug: 'plantilla-propuesta-valor',
    order: 3,
    title: 'Plantilla de propuesta de valor',
    category: 'Estrategia y copy',
    fileName: '03-plantilla-propuesta-valor.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Ejercicio estructurado para redactar el titular, subtítulo y argumento diferencial de tu página de inicio.',
    moduleSlug: '04-pagina-de-inicio',
    contentMarkdown: `# Plantilla de propuesta de valor

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

## 1. Diagnóstico en 4 preguntas
1. **¿Qué vendes exactamente?** (en palabras sencillas, sin adornos vacíos)
2. **¿A quién se lo vendes?** (perfil, tamaño o ubicación)
3. **¿Qué problema concreto resuelves?** (tiempo, coste, riesgo, comodidad, salud, imagen)
4. **¿Por qué elegirte frente a otra opción parecida?** (un hecho verificable, no «calidad y trato cercano»)

## 2. Tres fórmulas probadas para el titular principal (H1)
- **Fórmula directa:** \`[Servicio principal] en [ciudad/zona] para [tipo de cliente]\`
  *Ejemplo didáctico:* «Fisioterapia deportiva y rehabilitación en Valencia para corredores y deportistas amateurs».
- **Fórmula de resultado:** \`[Resultado concreto] sin [fricción principal]\`
  *Ejemplo didáctico:* «Lleva la contabilidad de tu pyme al día sin sorpresas fiscales ni correos sin responder».
- **Fórmula de claridad comercial:** \`[Qué hacemos] para que [beneficio tangible]\`
  *Ejemplo didáctico:* «Reformamos cocinas y baños en Bilbao con presupuesto cerrado y plazo por contrato».

## 3. Subtítulo de apoyo (1–2 frases)
Debe responder: *cómo trabajas, qué diferencia real aportas y cuál es el siguiente paso*.
> *Borrador de tu subtítulo:*
>

## 4. Tres pruebas que sostienen tu titular
Evita promesas genéricas. Sustitúyelas por hechos:
1. Dato o proceso comprobable:
2. Experiencia o especialización:
3. Garantía, horario o cercanía real:

## 5. Prueba de los 5 segundos
Enséñale tu titular y subtítulo a una persona que no trabaje en tu sector durante 5 segundos y pregúntale:
- ¿Qué vende este negocio?
- ¿Para quién es?
- ¿Qué tendría que hacer ahora si le interesara?
Si duda en alguna de las tres respuestas, simplifica las palabras.
`,
  },
  {
    slug: 'guia-redactar-servicios',
    order: 4,
    title: 'Guía para redactar servicios',
    category: 'Redacción comercial',
    fileName: '04-guia-redactar-servicios.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Estructura paso a paso para describir cada servicio transformando características técnicas en beneficios claros.',
    moduleSlug: '05-presentar-servicios',
    contentMarkdown: `# Guía para redactar páginas de servicios que venden

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

## Estructura recomendada para cada página de servicio
1. **Titular claro (H1):** Nombre del servicio + enfoque o ciudad si es negocio local.
2. **Problema habitual del cliente (2–3 líneas):** Demuestra que entiendes su situación real.
3. **Qué incluye el servicio (lista concreta):** Entregables, sesiones, plazos o etapas.
4. **Beneficios frente a características:** Qué gana el cliente en su día a día.
5. **Cómo trabajamos (3–4 pasos):** Reduce la incertidumbre del primer contacto.
6. **Orientación de precio o presupuesto:** Precio cerrado, rango orientativo «desde» o criterios claros.
7. **Pruebas y ejemplos:** Fotografías propias, caso práctico o testimonio autorizado.
8. **Preguntas frecuentes del servicio (3–5 dudas reales):** Duración, cancelaciones, desplazamiento, garantías.
9. **Llamada a la acción directa:** Botón claro y breve formulario o enlace a reserva.

## Tabla de conversión: de característica a beneficio
| Característica (lo que tienes) | Beneficio comercial (lo que importa al cliente) |
| :--- | :--- |
| «Respondemos tickets en horario de oficina» | «Te acompañamos con respuesta en el mismo día laborable para que tu negocio no se detenga» |
| «Usamos horno de leña tradicional» | «Pizzas de fermentación lenta con masa ligera y crujiente horneadas al momento» |
| «Evaluación biomecánica 3D» | «Detectamos el origen exacto de tu molestia antes de empezar el tratamiento» |
| «Contrato de obra detallado» | «Sabes cuánto vas a pagar y cuándo podrás volver a usar tu vivienda desde el primer día» |

## Checklist antes de publicar un servicio
- [ ] ¿Se entiende sin usar tecnicismos innecesarios?
- [ ] ¿Responde explícitamente a «qué incluye» y «para quién es»?
- [ ] ¿Incluye una llamada a la acción coherente con el servicio?
- [ ] ¿Cuenta con al menos una imagen auténtica o un esquema claro?
`,
  },
  {
    slug: 'checklist-confianza',
    order: 5,
    title: 'Checklist de confianza y credibilidad',
    category: 'Credibilidad',
    fileName: '05-checklist-confianza.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Lista práctica de señales verificables de transparencia, equipo, reseñas y datos de contacto reales.',
    moduleSlug: '06-generar-confianza',
    contentMarkdown: `# Checklist de confianza y credibilidad

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

Marca cada punto que ya se cumple en tu web actual o en tu borrador. Recuerda: **nunca inventes testimonios, clientes ni certificaciones**.

## Identidad y presencia real
- [ ] Nombre legal o fiscal claramente visible en el aviso legal y pie de página.
- [ ] Dirección física (si atiendes al público) o ciudad/ámbito de servicio real.
- [ ] Teléfono visible y pulsable desde móvil (\`tel:\`).
- [ ] Correo electrónico con dominio propio del negocio (ej. \`hola@tudominio.es\`).
- [ ] Horario real de atención actualizado.

## Equipo y experiencia
- [ ] Fotografías auténticas de las personas responsables o del espacio de trabajo.
- [ ] Trayectoria explicada con hechos concretos (años, especialidades, formación verificable).
- [ ] Número de colegiado o registro profesional cuando la profesión lo exige o aporta confianza.

## Pruebas sociales auténticas
- [ ] Reseñas reales enlazadas a Google Business Profile o plataformas verificables.
- [ ] Testimonios con autorización expresa del cliente y contexto (sin exageraciones genéricas).
- [ ] Proyectos, trabajos o antes/después reales explicando qué se hizo y por qué.

## Transparencia comercial y legal
- [ ] Explicación clara de cómo se solicita un presupuesto o se cancela una cita.
- [ ] Precios o criterios de valoración honestos (sin letra pequeña oculta).
- [ ] Enlaces visibles y actualizados a Aviso legal, Privacidad y Cookies cuando correspondan.
- [ ] Certificado HTTPS activo en toda la web (candado de seguridad del navegador).

## Señales de desconfianza a eliminar
- [ ] Sin fotografías de archivo artificiales haciéndose pasar por el equipo real.
- [ ] Sin contadores falsos, urgencia artificial ni ventanas emergentes invasivas al entrar.
- [ ] Sin erratas visibles ni enlaces rotos.
- [ ] Sin fechas desactualizadas de años anteriores en el pie de página o agenda.
`,
  },
  {
    slug: 'plantilla-llamadas-accion',
    order: 6,
    title: 'Plantilla de llamadas a la acción (CTA)',
    category: 'Conversión',
    fileName: '06-plantilla-llamadas-accion.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Banco de textos de botones, microcopys de apoyo y matriz para elegir entre presupuesto, cita, llamada o WhatsApp.',
    moduleSlug: '07-llamadas-a-la-accion',
    contentMarkdown: `# Plantilla de llamadas a la acción (CTA)

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

## Matriz de selección del CTA principal
| Tipo de negocio | Acción principal recomendada | Acción secundaria | Microtexto que reduce dudas |
| :--- | :--- | :--- | :--- |
| Clínica o consulta | Reservar una cita | Llamar ahora | «Confirmación en menos de 24 h laborables» |
| Restaurante | Reservar mesa | Ver carta | «Elige fecha, hora y comensales en 1 minuto» |
| Reformas / Empresa de servicios | Solicitar presupuesto | Llamar por teléfono | «Presupuesto orientativo sin compromiso» |
| Comercio local / Urgencias | Llamar ahora | Cómo llegar / WhatsApp | «Atención directa de lunes a sábado» |
| Consultoría / Profesional | Pedir una primera reunión | Escribir por formulario | «Llamada breve de 20 min para valorar tu caso» |

## Textos a evitar vs. textos más claros
- Evitar: **«Enviar»** → Preferir: **«Solicitar presupuesto»** o **«Enviar mi consulta»**.
- Evitar: **«Haz clic aquí»** → Preferir: **«Ver servicios de ortodoncia»**.
- Evitar: **«Más información»** → Preferir: **«Cómo funciona la revisión inicial»**.
- Evitar: **«Contactar»** (genérico) → Preferir: **«Hablar con un especialista»** o **«Reservar valoración»**.

## Mapa de ubicaciones de tus botones
- **Encabezado (arriba a la derecha):**
- **Primera pantalla de la portada (hero):**
- **Tras explicar servicios o beneficios:**
- **Después de testimonios o casos de éxito:**
- **Al final de la página (bloque de cierre):**

## Qué ocurre después del clic
- **Mensaje de confirmación visible:**
- **Plazo real de respuesta:**
- **Correo automático o pantalla de gracias:**
- **Alternativa si urge:** (ej. teléfono directo)
`,
  },
  {
    slug: 'checklist-seo-local',
    order: 7,
    title: 'Checklist SEO local',
    category: 'SEO local',
    fileName: '07-checklist-seo-local.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Comprobación práctica de palabras clave locales, metadatos, Google Business Profile, reseñas y enlazado interno.',
    moduleSlug: '08-seo-local',
    contentMarkdown: `# Checklist SEO local para negocios

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)
**Fuentes oficiales de referencia:**
- Google Search Central: https://developers.google.com/search
- Google Business Profile: https://www.google.com/business/

## 1. Coherencia de datos básicos (NAP)
- [ ] El **Nombre**, la **Dirección** y el **Teléfono** son exactamente iguales en la web, el pie de página y Google Business Profile.
- [ ] El horario comercial y festivos especiales están actualizados.

## 2. Google Business Profile
- [ ] Ficha verificada y reclamada por el propietario del negocio.
- [ ] Categoría principal precisa (y secundarias solo si reflejan servicios reales).
- [ ] Descripción útil escrita de forma natural (sin acumular palabras clave).
- [ ] Servicios y/o carta añadidos con información actualizada.
- [ ] Fotografías reales de la fachada, interior, equipo y trabajo.
- [ ] Enlace directo a la página web correcta y a la URL de reserva si existe.

## 3. SEO en la propia página web
- [ ] Cada página tiene un único titular \`<h1>\` descriptivo y natural.
- [ ] Cada página tiene un \`<title>\` único (aprox. 50–60 caracteres) con servicio y localidad cuando aplique.
- [ ] Cada página tiene una meta descripción clara y atractiva (aprox. 120–155 caracteres).
- [ ] Las páginas de servicio + ubicación contienen información **real y diferenciada** (no se crean decenas de copias cambiando solo el nombre del pueblo).
- [ ] La página de contacto incluye mapa o dirección escrita, teléfono pulsable e indicaciones de acceso.

## 4. Reseñas auténticas y reputación
- [ ] Protocolo respetuoso para invitar a clientes satisfechos a dejar reseña (sin incentivos indebidos ni reseñas falsas).
- [ ] Respuesta educada y profesional a las reseñas positivas y a las críticas.

## 5. Enlazado interno y técnica
- [ ] Desde la portada se enlaza a todos los servicios principales.
- [ ] Desde los artículos del blog se enlaza hacia los servicios relacionados.
- [ ] Sitemap XML enviado y verificado en Google Search Console (https://search.google.com/search-console/about).
`,
  },
  {
    slug: 'checklist-accesibilidad-movil',
    order: 8,
    title: 'Checklist de accesibilidad y experiencia móvil',
    category: 'UX y accesibilidad',
    fileName: '08-checklist-accesibilidad-movil.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Guía de revisión inspirada en las pautas WCAG del W3C y en usabilidad móvil para llegar a más clientes sin barreras.',
    moduleSlug: '09-diseno-ux-experiencia',
    contentMarkdown: `# Checklist de accesibilidad y experiencia móvil

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)
**Referencia oficial:** W3C WAI / WCAG (https://www.w3.org/WAI/standards-guidelines/wcag/)

## 1. Legibilidad y contraste
- [ ] Tamaño de texto de lectura cómodo (al menos 16 px en cuerpo de texto).
- [ ] Contraste suficiente entre texto y fondo (mínimo **4.5:1** en texto normal y **3:1** en texto grande según WCAG AA).
- [ ] Longitud de línea equilibrada (aprox. 60–75 caracteres en escritorio) y buen interlineado.
- [ ] Ningún mensaje importante depende únicamente del color (usa texto o icono además de color).

## 2. Navegación y móvil
- [ ] La web se visualiza correctamente en una pantalla de 360–390 px de ancho sin desplazamiento horizontal.
- [ ] Botones y enlaces fáciles de pulsar con el pulgar (mínimo aproximado 44×44 px).
- [ ] El menú móvil se abre, se cierra y permite llegar a Contacto sin dificultad.
- [ ] El teléfono utiliza enlace directo \`tel:\` y no obliga a copiar el número.

## 3. Formularios e imágenes
- [ ] Cada campo del formulario tiene una etiqueta visible (\`<label>\`), no solo un texto dentro del recuadro.
- [ ] Los mensajes de error explican claramente qué corregir.
- [ ] Las imágenes informativas incluyen texto alternativo (\`alt\`) descriptivo y conciso.
- [ ] Las imágenes están comprimidas y dimensionadas para cargar rápido en datos móviles.

## 4. Teclado y estructura semántica
- [ ] Se puede recorrer toda la página usando únicamente la tecla \`Tab\`.
- [ ] El foco del teclado es claramente visible en botones, enlaces y campos.
- [ ] Los encabezados siguen una jerarquía lógica (\`h1\`, después \`h2\`, después \`h3\`).
- [ ] Las tablas tienen encabezados claros y no rompen la pantalla en móvil.

*Nota:* Esta lista recoge buenas prácticas esenciales y no sustituye una auditoría formal de conformidad WCAG ni una evaluación jurídica específica.
`,
  },
  {
    slug: 'plantilla-auditoria-comercial',
    order: 9,
    title: 'Plantilla de auditoría comercial web',
    category: 'CRO y análisis',
    fileName: '09-plantilla-auditoria-comercial.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Ficha imprimible para revisar cualquier web de negocio en 6 áreas clave y priorizar mejoras de mayor impacto.',
    moduleSlug: '10-convertir-visitas-en-clientes',
    contentMarkdown: `# Plantilla de auditoría comercial web

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

Evalúa cada criterio con: **0** (No cumple), **1** (Mejorable) o **2** (Correcto).

| Área | Criterio a revisar | Puntos (0–2) | Qué cambiar exactamente |
| :--- | :--- | :---: | :--- |
| Claridad | En 5 segundos se entiende qué vendes, para quién y dónde | | |
| Propuesta | El titular destaca beneficios y no frases vacías | | |
| Estructura | El menú tiene 5–6 enlaces claros sin jerga interna | | |
| Servicios | Cada servicio importante explica alcance, proceso y dudas | | |
| Confianza | Hay datos reales, equipo, fotos propias y pruebas verificables | | |
| CTA | Hay una llamada a la acción principal coherente y visible | | |
| Formularios | Pide solo campos imprescindibles e informa del plazo de respuesta | | |
| SEO local | Títulos, descripciones y ficha de Google están alineados | | |
| Móvil / UX | Se lee y navega con soltura desde el teléfono | | |
| Medición | Existe analítica respetando el consentimiento y Search Console | | |

## Priorización de acciones (Impacto vs. Esfuerzo)
1. **Cambios rápidos de alto impacto (hacer esta semana):**
2. **Mejoras estructurales (hacer este mes):**
3. **Evoluciones continuas (revisar cada trimestre):**

*Recordatorio:* Ninguna mejora garantiza por sí sola un número concreto de clientes; los resultados dependen también de la oferta, la demanda, el precio, la reputación y el seguimiento comercial.
`,
  },
  {
    slug: 'plan-lanzamiento-web',
    order: 10,
    title: 'Plan de lanzamiento de una web',
    category: 'Publicación',
    fileName: '10-plan-lanzamiento-web.md',
    formatLabel: 'Markdown e imprimible',
    summary: 'Lista definitiva previa y posterior al lanzamiento: dominio, HTTPS, pruebas de formularios, legalidad y Search Console.',
    moduleSlug: '11-medicion-mejora-continua',
    contentMarkdown: `# Plan de lanzamiento de una web de negocio

**Curso:** Cómo crear la web de tu negocio y conseguir clientes — Academia Webgae (https://webgae.com/)

## Fase 1: 7 días antes de publicar
- [ ] Revisar ortografía, precios, horarios y teléfonos en todas las páginas.
- [ ] Comprobar todos los enlaces internos y externos (cero páginas 404).
- [ ] Probar el formulario de contacto desde móvil y ordenador y verificar que el correo llega (incluyendo carpeta de spam).
- [ ] Verificar la página de confirmación o mensaje tras el envío.
- [ ] Comprobar las etiquetas SEO (\`title\`, \`meta description\`, \`canonical\` y Open Graph).
- [ ] Verificar que el certificado HTTPS estará activo y que \`http://\` redirige a \`https://\`.

## Fase 2: Privacidad y requisitos legales (España)
- [ ] Revisar con asesoría o siguiendo las guías de la **AEPD** (https://www.aepd.es/) y del **BOE** (https://www.boe.es/) las obligaciones aplicables a tu actividad:
  - Aviso legal (datos del titular según LSSI-CE cuando proceda).
  - Política de privacidad (RGPD y LOPDGDD).
  - Política de cookies y panel de consentimiento previo antes de activar analítica no exenta o publicidad.
- [ ] Añadir enlace a la política de privacidad y primera capa informativa en los formularios de contacto.

## Fase 3: Día del lanzamiento
- [ ] Abrir la web publicada en modo incógnito desde móvil y escritorio.
- [ ] Enviar un formulario de prueba real.
- [ ] Confirmar que el dominio sin \`www\` y con \`www\` redirigen correctamente a una sola versión.
- [ ] Comprobar que el archivo \`robots.txt\` no bloquea la indexación de la web pública.

## Fase 4: Primeros 30 días después de publicar
- [ ] Dar de alta la propiedad en **Google Search Console** y enviar el \`sitemap.xml\`.
- [ ] Actualizar el enlace web en **Google Business Profile**, redes sociales y firma de correo.
- [ ] Configurar eventos clave en **Google Analytics 4** (solo con consentimiento cuando sea exigible).
- [ ] Anotar dudas reales de los primeros visitantes y planificar una mejora mensual.
`,
  },
];
