---
order: 11
title: Medición y mejora continua
shortTitle: Medición y analítica
description: Conoce Google Analytics 4 y Google Search Console desde cero, decide qué indicadores merecen atención y entiende las implicaciones de privacidad y consentimiento en España.
duration: 25 min
phase: Optimización y cierre
objectives:
  - Comprender qué información útil aporta Google Search Console y cuál aporta Google Analytics 4.
  - Identificar indicadores comerciales relevantes evitando métricas de vanidad que no ayudan a decidir.
  - Respetar las obligaciones de privacidad y consentimiento de cookies al instalar herramientas de medición.
keyTakeaways:
  - Google Search Console muestra cómo apareces en Google; Google Analytics 4 muestra qué hacen las visitas dentro de tu web.
  - Antes de activar herramientas de analítica que usen cookies no exentas, informa con claridad y recaba el consentimiento previo cuando sea exigible.
  - Una revisión mensual de 30 minutos aporta más valor que mirar gráficos diarios sin tomar decisiones.
recommendedResources:
  - plan-lanzamiento-web
businessActivity: Prepara tu hoja de seguimiento mensual en una tabla sencilla con 5 indicadores (impresiones locales, clics desde Google, páginas más vistas, envíos de formulario y contactos útiles registrados por tu negocio) y anota tu primera fecha de revisión.
quiz:
  - question: ¿Qué herramienta oficial de Google te permite comprobar qué búsquedas llevan a tu web y si existen páginas con errores de indexación?
    options:
      - Google Search Console.
      - Google Maps Street View.
      - Un procesador de textos.
    correctIndex: 0
    explanation: Google Search Console ofrece datos directos sobre consultas orgánicas, impresiones, clics, envío del sitemap e incidencias técnicas de rastreo o indexación.
  - question: ¿Cuál de estos conjuntos de indicadores resulta más útil para evaluar la salud comercial de una web de servicios?
    options:
      - Solo el número total de páginas visitadas al año.
      - Clics desde búsquedas locales, formularios enviados, clics en teléfono/reserva y cuántos contactos acabaron siendo oportunidades reales.
      - Número de cambios de color realizados en el menú.
    correctIndex: 1
    explanation: Combinar datos de visibilidad con acciones comerciales reales (y su calidad fuera de la web) permite tomar decisiones útiles para el negocio.
  - question: Respecto a las cookies y herramientas de medición en España, ¿cuál es el principio correcto?
    options:
      - Instalar cualquier herramienta de seguimiento siempre antes de preguntar al usuario.
      - Evaluar si la configuración requiere consentimiento según la normativa aplicable y, cuando proceda, informar claramente y no activar las cookies no exentas antes del consentimiento.
      - Ocultar la política de cookies porque asusta a los clientes.
    correctIndex: 1
    explanation: La Agencia Española de Protección de Datos (AEPD) exige información clara y consentimiento previo válido para cookies no estrictamente necesarias, salvo los supuestos específicos de exención legalmente previstos.
sources:
  - label: Google Analytics — Centro de ayuda oficial
    url: https://support.google.com/analytics/
  - label: Google Search Console — Información oficial
    url: https://search.google.com/search-console/about
  - label: AEPD — Guía sobre el uso de las cookies
    url: https://www.aepd.es/
  - label: BOE — Legislación aplicable (LSSI-CE)
    url: https://www.boe.es/
---

## Por qué medir sin agobiarse

Una vez publicada tu web, el trabajo no termina para siempre: comienza la etapa de escuchar qué funciona y qué necesita ajustes. No se trata de vivir pendiente de los gráficos, sino de hacer una **revisión tranquila una vez al mes** para responder tres preguntas:

1. ¿Nos están encontrando las personas adecuadas?
2. ¿Qué páginas les interesan más y dónde se marchan?
3. ¿Cuántas oportunidades comerciales reales nos han llegado desde la web?

## Introducción a Google Search Console

[Google Search Console](https://search.google.com/search-console/about) es una herramienta gratuita de Google pensada para propietarios de sitios web. No requiere instalar cookies de seguimiento en el navegador del usuario y ofrece información muy valiosa:

- **Consultas reales:** con qué frases exactas aparece tu negocio en los resultados de búsqueda.
- **Impresiones y clics:** cuántas veces se mostró tu página y cuántas entraron.
- **Páginas indexadas y errores:** si Google puede leer tu web, si tu `sitemap.xml` está bien procesado y si hay páginas rotas o bloqueadas por error.
- **Rendimiento móvil y experiencia:** avisos si detecta problemas importantes de velocidad o usabilidad.

## Introducción a Google Analytics 4

[Google Analytics 4](https://support.google.com/analytics/) se centra en lo que ocurre **una vez que la persona ya está dentro de tu web**:

- Desde qué canales llegan las visitas (buscador, redes, enlaces, tráfico directo).
- Qué páginas de servicio leen con mayor frecuencia.
- Si interactúan con elementos clave (envío de formulario, clic en el teléfono, descarga de una guía, página `/gracias/`).

> **Nota sobre precisión de los datos:** Si tu panel de cookies respeta correctamente la decisión del usuario de rechazar el seguimiento, Google Analytics no registrará a quienes hayan rechazado. Es algo normal y ético; por eso conviene contrastar siempre la analítica con los **formularios, llamadas y reservas reales** que recibes en tu negocio.

## Privacidad y consentimiento (España y Unión Europea)

En España, el uso de herramientas de analítica web y cookies se rige por la **LSSI-CE** (consultable en el [BOE](https://www.boe.es/)), el **RGPD** y la **LOPDGDD**, bajo la supervisión de la [Agencia Española de Protección de Datos (AEPD)](https://www.aepd.es/).

Como principio general educativo (sin sustituir el asesoramiento legal concreto para tu caso):

- Informa con lenguaje sencillo de qué cookies o tecnologías utilizas y con qué finalidad.
- Cuando se trate de cookies no estrictamente necesarias (como analítica no exenta o publicidad), **no deben activarse hasta que el usuario haya otorgado su consentimiento**, y rechazar debe ser tan sencillo como aceptar.
- Si prefieres evitar complejidad de consentimiento en una web muy pequeña, puedes valorar herramientas de analítica respetuosas con la privacidad sin cookies (o revisar las guías oficiales de la AEPD sobre medición de audiencia exenta y sus requisitos estrictos).
- En la configuración de GA4, revisa los ajustes de conservación de datos y evita enviar nunca datos personales identificables (como nombre, correo o teléfono) dentro de las URLs o eventos.

## Medición de formularios, llamadas y clics

Las tres acciones clave que conviene vigilar en una web de negocio son:

1. **Formularios completados:** la forma más sencilla de medirlos es mostrar una página de confirmación (`/gracias/`) tras el envío y contar sus visitas, o registrar un evento específico al completarse correctamente.
2. **Clics en teléfono y WhatsApp:** permiten saber si las visitas móviles están utilizando el contacto directo.
3. **Clics hacia reservas o descarga de catálogos:** útiles en restaurantes, clínicas y negocios con cita previa.

## Indicadores importantes (y cuáles ignorar)

| Indicador útil (te ayuda a decidir) | Qué indica realmente |
| :--- | :--- |
| **Clics en búsquedas de servicios + ciudad** | Si tu web atrae intención comercial local |
| **Contactos o reservas recibidos** | Volumen de actividad comercial generada |
| **Tasa de contacto de páginas de servicio** | Si cada servicio convence o necesita mejoras |
| **Calidad real de los contactos (registro propio)** | Si estás atrayendo al cliente adecuado |
| **Páginas con muchas visitas y cero clics** | Posible falta de claridad, confianza o CTA |

No te obsesiones con pequeñas variaciones semanales ni con el «número de visitas totales» si no vienen acompañadas de interés real.

## Cómo elaborar un plan de mejora continua

Reserva **30 minutos el primer lunes de cada mes**:

1. **Mira (10 min):** revisa las 5 páginas más vistas en Search Console y tus contactos reales del mes.
2. **Detecta (10 min):** elige un solo problema claro (ej. una página de servicio con visitas pero sin consultas, o una búsqueda nueva que la gente hace y aún no respondes bien).
3. **Mejora y anota (10 min):** aplica un cambio sencillo, anota la fecha y revísalo pasados 30–60 días.

## Ejercicio práctico del módulo

Descarga el **Plan de lanzamiento de una web** en la sección de Recursos y deja definidos:

1. La lista de 5 indicadores que revisarás una vez al mes.
2. Cómo registrarás manualmente si los contactos llegaron por formulario, llamada, WhatsApp o Google Business Profile.
3. Qué revisión legal y de cookies necesitas completar antes de activar tu sistema de analítica.
