---
order: 9
title: Diseño, UX y experiencia de usuario
shortTitle: Diseño y UX
description: Aprende los fundamentos prácticos de jerarquía visual, tipografía, contraste, navegación móvil, accesibilidad WCAG y velocidad de carga sin necesidad de programar.
duration: 30 min
phase: Captación y SEO
objectives:
  - Aplicar criterios claros de jerarquía visual, tipografía, color y contraste para mejorar la lectura.
  - Revisar la experiencia móvil, la navegación y la usabilidad de los formularios desde el punto de vista del usuario.
  - Comprobar aspectos básicos de accesibilidad (WCAG), imágenes optimizadas y velocidad antes de publicar.
keyTakeaways:
  - Un buen diseño comercial no es el más llamativo, sino el que se entiende más rápido y se usa sin esfuerzo.
  - Mejorar el contraste, el tamaño de letra y el tamaño de botones en móvil beneficia a todos los visitantes, no solo a quienes tienen necesidades específicas.
  - Las imágenes demasiado pesadas son la causa más frecuente de carga lenta en webs de pequeños negocios.
recommendedResources:
  - checklist-accesibilidad-movil
businessActivity: Abre tu web actual (o un prototipo) en tu teléfono móvil usando datos móviles y recorre la ruta completa hasta pulsar el botón de contacto o enviar un formulario. Anota tres fricciones concretas que corregirías.
quiz:
  - question: ¿Qué contraste mínimo recomienda la pauta WCAG AA entre el texto normal y su fondo?
    options:
      - 1.5:1
      - 4.5:1
      - 10:1 únicamente para titulares.
    correctIndex: 1
    explanation: Las pautas WCAG (W3C) establecen un contraste mínimo de 4.5:1 para texto normal y 3:1 para texto grande con el fin de garantizar una lectura cómoda.
  - question: ¿Por qué nunca debe depender un aviso de error o éxito únicamente del color (por ejemplo, poner un borde rojo sin texto)?
    options:
      - Porque las personas con daltonismo o dificultades de percepción del color pueden no distinguir la diferencia si no hay un texto o icono que lo explique.
      - Porque el color rojo ralentiza la carga de la página.
      - Porque los motores de búsqueda penalizan los colores primarios.
    correctIndex: 0
    explanation: Combinar siempre color con etiqueta textual clara (por ejemplo, «Falta indicar el correo electrónico») hace el mensaje comprensible para cualquier usuario.
  - question: ¿Cuál suele ser la mejora más rápida cuando una web de negocio tarda demasiado en abrirse en el móvil?
    options:
      - Añadir más animaciones de entrada para entretener al visitante.
      - Comprimir y redimensionar las fotografías al tamaño real que se muestra en pantalla (por ejemplo, formatos ligeros como WebP o JPEG optimizado).
      - Duplicar las fuentes tipográficas cargadas en la página.
    correctIndex: 1
    explanation: Subir fotos de cámara de 5 MB directamente a una tarjeta pequeña dispara el tiempo de carga y consume los datos del visitante.
sources:
  - label: W3C WAI — Iniciativa de Accesibilidad Web
    url: https://www.w3.org/WAI/
  - label: W3C — Pautas WCAG
    url: https://www.w3.org/WAI/standards-guidelines/wcag/
  - label: Google Search Central — Experiencia en la página
    url: https://developers.google.com/search/docs/appearance/page-experience
---

## Jerarquía visual: guiar la mirada sin gritar

Cuando un visitante abre una página, no la lee palabra por palabra desde la primera esquina: primero **escanea**. La jerarquía visual consiste en ordenar tamaño, peso, espacio y contraste para que quede obvio qué es lo más importante en cada pantalla.

- **Un titular principal claramente más grande** que los subtítulos y el cuerpo de texto.
- **Un solo elemento de alto contraste** para la acción principal (el botón clave).
- **Espacio en blanco suficiente** alrededor de cada bloque: amontonar texto y fotos agota la lectura y da sensación de desorden.

## Tipografía y legibilidad

- Utiliza **máximo dos familias tipográficas** (por ejemplo, una para titulares y otra muy clara para lectura).
- Mantén el cuerpo de texto en torno a **16 px o más** en escritorio y móvil.
- Deja un **interlineado generoso** (entre 1,5 y 1,7) para que las líneas respiren.
- Evita párrafos muy anchos en pantallas grandes: una línea cómoda ronda los **60 a 75 caracteres**.
- Evita escribir párrafos largos en **mayúsculas** o en cursiva; cuestan mucho más de leer.

## Colores y contraste

Una regla sencilla para mantener coherencia visual sin recargar es la proporción **60-30-10**:

- **60 % fondo neutro** (blanco, gris muy claro o tono limpio que facilite la lectura).
- **30 % estructura** (texto oscuro, bordes suaves, superficies secundarias).
- **10 % acento** (reservado para botones principales, enlaces activos e indicadores clave).

Comprueba siempre que existe **contraste suficiente** entre texto y fondo. Texto gris muy claro sobre blanco o texto blanco sobre fotos luminosas sin sombra suelen ser ilegibles en exteriores con la pantalla del móvil.

## Menús y navegación

- Sitúa el menú principal arriba, en una sola línea limpia, con **5 o 6 opciones claras**.
- Utiliza palabras cotidianas: «Inicio», «Servicios», «Proyectos», «Sobre nosotros», «Contacto».
- Evita submenús desplegables de tres niveles que resultan frustrantes en pantallas táctiles.
- Asegúrate de que al pulsar el logotipo se regresa siempre a la página de inicio.

## Diseño responsive y experiencia móvil

En muchos sectores locales (restaurantes, clínicas, comercios, servicios urgentes), **más de la mitad de las visitas llegan desde un teléfono móvil**. Revisa siempre tu web en una pantalla estrecha:

- Cero desplazamiento horizontal (nada debe salirse por el borde derecho).
- Botones y enlaces con tamaño cómodo para el pulgar (aproximadamente **44 × 44 px** de área pulsable).
- Teléfono, dirección y botón principal accesibles sin tener que hacer malabares.
- Textos breves y tablas que permitan desplazarse dentro de su caja o se adapten en vertical.

## Accesibilidad web (WCAG) explicada de forma práctica

La accesibilidad no beneficia solo a personas con discapacidad permanente: también ayuda a alguien con la pantalla al sol, con una mano ocupada, con conexión lenta o con vista cansada. Las pautas oficiales **WCAG** del [W3C WAI](https://www.w3.org/WAI/standards-guidelines/wcag/) se resumen en cuatro principios sencillos: la web debe ser **perceptible, operable, comprensible y robusta**.

En el día a día de un pequeño negocio, esto se traduce en:

- Textos alternativos (`alt`) que describen las imágenes relevantes.
- Contraste suficiente (mínimo 4,5:1 para texto normal en nivel AA).
- Navegación posible usando solo el teclado (`Tab` y `Enter`), con foco visible.
- Etiquetas claras en todos los campos de formulario.
- No transmitir información únicamente por color (añade siempre texto o icono).

## Velocidad de carga e imágenes optimizadas

Los visitantes tienen poca paciencia cuando están buscando una solución rápida. Dos consejos básicos que no requieren ser programador:

- **Optimiza las fotos antes de subirlas:** no subas directamente una imagen de cámara de 4000 px de ancho y 6 MB. Redimensiónala al ancho real aproximado que necesita (por ejemplo, 1200–1600 px para cabecera, 800 px para tarjetas) y comprímela en JPEG optimizado o WebP.
- **Evita el exceso de adornos:** vídeos pesados en reproducción automática, demasiados complementos innecesarios y ventanas emergentes empeoran tanto la velocidad como la experiencia.

## Errores de usabilidad habituales y ejercicio de análisis

Revisa este listado comparando una web bien cuidada con otra con fricciones:

| Aspecto | Error frecuente | Mejora práctica |
| :--- | :--- | :--- |
| **Texto sobre foto** | Titular blanco sobre una foto clara sin degradado ni fondo | Añadir un velo oscuro suave o separar texto y foto en dos columnas |
| **Teléfono en móvil** | Imagen o texto plano que no se puede pulsar | Enlace directo `tel:` para iniciar llamada con un toque |
| **Formularios** | Solo texto de ayuda dentro de la casilla que desaparece al escribir | Etiqueta fija visible encima de cada campo |
| **Pop-ups** | Ventana emergente al segundo de entrar tapando el contenido | Eliminar interrupciones iniciales y mostrar ofertas al final o en contexto |

## Cómo comprobar la web antes de publicarla

Antes de dar tu web por terminada, haz una prueba real:

1. Pídele a dos personas que no la hayan visto que intenten encontrar tu precio/horario y contactar contigo desde el móvil.
2. Observa en silencio dónde dudan o dónde pulsan por error.
3. Recorre la **Checklist de accesibilidad y experiencia móvil** de la sección de Recursos.
