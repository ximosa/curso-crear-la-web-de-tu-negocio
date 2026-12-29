---
order: 1
title: Fundamentos para tener una web
shortTitle: Fundamentos web
description: Entiende sin tecnicismos qué son el dominio, el hosting, los DNS, el correo profesional y el certificado SSL, cómo elegir proveedores y cómo conservar siempre la propiedad de tus servicios.
duration: 25 min
phase: Estrategia
objectives:
  - Comprender qué papel cumplen el dominio, el hosting, los DNS, el correo profesional y el SSL (HTTPS) usando analogías cotidianas.
  - Saber qué preguntar y comparar al contratar proveedores sin pagar de más ni quedar atado a condiciones opacas.
  - Garantizar que el dominio, el alojamiento, el correo y las cuentas digitales estén siempre a nombre del titular del negocio.
keyTakeaways:
  - Dominio, hosting y correo son piezas distintas; puedes contratarlas en el mismo sitio o por separado, pero deben estar siempre a tu nombre.
  - Los DNS actúan como una agenda que conecta tu dominio con el servidor de tu web y con tu correo profesional.
  - Perder la titularidad o las claves de tu dominio y tu hosting puede dejarte sin web y sin correo de un día para otro si cambias de proveedor.
recommendedResources:
  - checklist-fundamentos-propiedad
businessActivity: Haz hoy un inventario en papel o en el checklist descargable con el titular legal, la cuenta de correo de acceso, el proveedor y la fecha de renovación de tu dominio, hosting, correo profesional y cuentas de Google.
quiz:
  - question: Si comparamos tu web con una tienda física, ¿qué equivalencia describe mejor el dominio y el hosting?
    options:
      - El dominio es el escaparate interior y el hosting es el logotipo de la fachada.
      - El dominio es la dirección postal de tu negocio y el hosting es el local donde guardas y enseñas tu web.
      - El dominio y el hosting son exactamente lo mismo y nunca pueden contratarse en proveedores distintos.
    correctIndex: 1
    explanation: El dominio es el nombre por el que te encuentran (tunegocio.es) y el hosting es el espacio en un servidor donde viven los archivos, textos e imágenes de tu página.
  - question: ¿Cuál es la función principal de los registros DNS?
    options:
      - Diseñar los colores y la tipografía de la página de inicio.
      - Traducir tu nombre de dominio en las direcciones técnicas correctas para dirigir a cada visitante a tu web y entregar tus correos en tu buzón.
      - Sustituir al aviso legal en las páginas de contacto.
    correctIndex: 1
    explanation: "Los DNS funcionan como una guía telefónica de Internet: indican dónde está alojada tu web (registros A/CNAME) y qué servicio gestiona tu correo (registros MX)."
  - question: ¿Quién debe figurar como titular legal y administrador principal del dominio y del hosting de tu empresa?
    options:
      - Siempre el diseñador web o la agencia que montó la página, para evitar molestias.
      - El propio titular del negocio (autónomo o empresa), con su correo de recuperación y acceso propio, dando permisos limitados al proveedor técnico cuando los necesite.
    correctIndex: 1
    explanation: Conservar la titularidad evita bloqueos, rescates costosos o pérdidas de dominio y correo si decides cambiar de agencia o el proveedor deja de prestar servicio.
sources:
  - label: Dominios.es (Red.es) — Registro oficial de dominios .es
    url: https://www.dominios.es/
  - label: ICANN — Información general sobre dominios y titularidad
    url: https://www.icann.org/
  - label: Let's Encrypt — Certificados SSL/TLS gratuitos
    url: https://letsencrypt.org/
  - label: AEPD — Privacidad y seguridad en servicios digitales
    url: https://www.aepd.es/
---

## Antes de pensar en el diseño, asegura la base

Muchas pequeñas empresas y autónomos empiezan una web eligiendo colores, plantillas o textos, y descubren meses después que no saben dónde está registrado su dominio, quién paga el alojamiento o por qué sus correos acaban en la carpeta de spam.

Antes de hablar de marketing o estructura comercial, conviene entender **cinco piezas básicas** y una regla de oro sobre la propiedad. No necesitas programar ni gestionar servidores: basta con comprender qué es cada elemento para tomar buenas decisiones y hablar de tú a tú con cualquier proveedor.

## La analogía más sencilla: tu web como un local real

| Pieza técnica | Equivalencia cotidiana | Para qué sirve exactamente |
| :--- | :--- | :--- |
| **Dominio** | La dirección de tu calle (`tunegocio.es`) | El nombre único que escriben tus clientes en el navegador para llegar a tu web. |
| **Hosting** (alojamiento) | El local o edificio alquilado | El espacio en un ordenador conectado todo el día (servidor) donde se guardan tus páginas, fotos y archivos. |
| **DNS** | La guía o centralita de direcciones | Las instrucciones que conectan tu dominio con el hosting donde está tu web y con el servidor donde llega tu correo. |
| **Correo profesional** | El buzón oficial con el nombre de tu empresa | Direcciones como `hola@tunegocio.es` que transmiten seriedad y te pertenecen independientemente del proveedor. |
| **SSL / HTTPS** | El candado y el cristal blindado del mostrador | Cifra la comunicación entre el navegador del visitante y tu web para proteger los datos enviados en formularios y dar seguridad. |

## 1. Dominio: tu nombre en Internet

Un dominio es un nombre único (por ejemplo, `clinicamartin.es` o `reformasnorte.com`) que **no se compra para siempre, sino que se renueva** cada año o cada varios años.

- **¿`.es` o `.com`?** Si tu mercado principal está en España, un `.es` resulta claro, cercano y suele tener más disponibilidad. Un `.com` es el estándar internacional. Si tu presupuesto lo permite y el nombre es importante para tu marca, puedes registrar ambos y redirigir uno al principal (para evitar confusiones y contenido duplicado).
- **Consejos para elegirlo:** corto, fácil de pronunciar por teléfono, sin guiones ni números innecesarios y que represente tu marca real.
- **No pongas fechas ni trucos artificiales** en el nombre si quieres que te sirva durante muchos años.

Puedes consultar la normativa y el estado oficial de dominios `.es` en [Dominios.es (Red.es)](https://www.dominios.es/) y las recomendaciones internacionales de titularidad en [ICANN](https://www.icann.org/).

## 2. Hosting (alojamiento web): dónde vive tu página

Para que tu web esté visible a cualquier hora, sus archivos deben estar en un servidor profesional conectado a Internet. A ese alquiler de espacio y recursos lo llamamos **hosting**.

No todos los negocios necesitan lo mismo:

- **Web estática** (como una guía o web corporativa rápida sin base de datos ni usuarios): puede alojarse con costes muy bajos o incluso en plataformas estáticas como GitHub Pages, Netlify o Cloudflare Pages.
- **Hosting compartido profesional:** suficiente y habitual para la mayoría de webs corporativas pequeñas (por ejemplo, sitios hechos en WordPress).
- **Alojamiento gestionado o servidor dedicado:** pensado para tiendas online con mucho tráfico o proyectos con necesidades técnicas avanzadas.

> **Criterio práctico:** Desconfía tanto de los planes sospechosamente baratos sin soporte ni copias de seguridad como de pagar cifras elevadas por recursos que una web pequeña no va a usar.

## 3. DNS: la pieza que nadie ve pero lo conecta todo

Los **DNS** (*Domain Name System*) traducen el nombre fácil de recordar (`tunegocio.es`) en la dirección técnica donde vive realmente tu web y tu correo.

Como propietario del negocio no necesitas memorizar códigos, pero sí te conviene reconocer tres nombres básicos si alguna vez abres el panel de tu proveedor:

- **Registros `A` / `CNAME`:** dicen en qué servidor está tu página web (con y sin `www`).
- **Registros `MX`:** dicen qué proveedor recibe y entrega tu correo electrónico (`hola@tunegocio.es`).
- **Registros `TXT` (como SPF, DKIM y DMARC):** ayudan a demostrar que los correos enviados desde tu dominio son legítimos y evitan que acaben en spam o que terceros suplanten tu dirección.

> **Advertencia habitual:** Al cambiar de hosting o rediseñar la web, **nunca sobrescribas los registros DNS a ciegas**. Si alguien borra por error los registros `MX`, tu correo profesional dejará de recibir mensajes aunque la web siga funcionando.

## 4. Correo profesional

Escribir presupuestos a una empresa desde `reformasjuan87@gmail.com` cuando ya tienes un dominio propio (`reformasjuan.es`) resta seriedad y hace que tus comunicaciones no parezcan unificadas.

Con un **correo profesional** (`contacto@tunegocio.es` o `nombre@tunegocio.es`):

- Refuerzas tu marca en cada presupuesto, factura y firma.
- Mantienes el control del buzón si cambia un empleado o colaborador.
- Puedes separar el correo de la web: por ejemplo, tener la web en un proveedor rápido y el correo en un servicio especializado (Google Workspace, Microsoft 365, Proton, Zoho o el correo de tu proveedor de hosting si ofrece buena entregabilidad).

## 5. Certificado SSL y HTTPS

Habrás visto que las direcciones seguras empiezan por **`https://`** y muestran un indicador de conexión segura en el navegador. Eso se consigue con un **certificado SSL/TLS**.

- Cifra los datos que un visitante envía a través de tu formulario de contacto o de pago.
- Evita el temido mensaje de advertencia *«No seguro»* que hace huir a muchos clientes antes de leer tu portada.
- Hoy en día, la mayoría de proveedores de hosting incluyen **certificados SSL gratuitos** (por ejemplo, a través de [Let's Encrypt](https://letsencrypt.org/)) con renovación automática.

No pagues un sobrecoste elevado por un certificado básico de validación de dominio cuando tu proveedor ya lo ofrece incluido.

## 6. Cómo elegir proveedores sin equivocarte

Antes de contratar el dominio, el hosting o el correo, comprueba esta lista de seis criterios:

1. **Soporte real en tu idioma:** ¿cómo responden cuando surge un problema (correo, chat, teléfono) y en qué horario?
2. **Copias de seguridad automáticas:** ¿con qué frecuencia se guardan (mejor diarias) y qué facilidad hay para restaurarlas?
3. **Certificado SSL incluido** y renovación automática.
4. **Claridad en el precio de renovación:** muchos proveedores anuncian un precio muy bajo solo el primer año y lo multiplican al renovar. Revisa siempre la tarifa del segundo año.
5. **Facilidad para migrar y salir:** sin permanencias abusivas ni penalizaciones ocultas si en el futuro decides cambiar de hosting.
6. **Servidores adecuados y buena reputación:** preferiblemente con centros de datos en Europa si trabajas con clientes europeos y debes cuidar la protección de datos.

## 7. Propiedad de los servicios: la regla que te evita disgustos

Este es, probablemente, el consejo más importante de todo el curso para autónomos y pymes:

**Todos los activos digitales de tu negocio deben estar registrados a tu nombre legal (persona física o sociedad), con un correo de administración y un método de pago bajo tu control.**

Esto incluye:

- El **dominio** (titular y correo del registrante).
- El **hosting** y sus copias de seguridad.
- El **correo profesional** y la cuenta administradora.
- La ficha de **Google Business Profile**.
- **Google Search Console** y **Google Analytics**.
- El acceso de administrador de tu gestor de contenidos (WordPress, etc.) o repositorio de código (GitHub).

### Cómo colaborar con un diseñador o agencia sin ceder la propiedad

Un buen profesional **nunca necesitará ser el dueño de tu dominio** para trabajar contigo. Lo habitual y sano es:

- Tú creas la cuenta (o el proveedor la crea usando tus datos fiscales y tu correo).
- Luego le asignas un **usuario delegado o permiso técnico temporal** para instalar, configurar o mantener la web.
- Cuando termina el proyecto o la colaboración, conservas el control total y puedes revocar o actualizar accesos sin traumas.

> **Señal de alerta:** Si un proveedor se niega a que el dominio esté a tu nombre, no te entrega facturas desglosadas ni acceso de administrador, o cobra por «liberar tu propio dominio», conviene aclararlo por escrito antes de seguir pagando.

## Preguntas frecuentes rápidas

- **¿Tengo que comprar el dominio y el hosting en la misma empresa?** No es obligatorio. Muchas empresas prefieren tener el dominio en un registrador sencillo y el hosting donde mejor rinda su web, conectándolos mediante DNS. Tenerlo junto es más cómodo al empezar, siempre que ambos sean tuyos y las renovaciones sean razonables.
- **¿Qué pasa si olvido renovar el dominio?** Primero entra en un periodo de gracia donde aún puedes recuperarlo (a veces con recargo). Si caduca del todo, puede quedar libre para que cualquiera lo compre y dejar tu web y tu correo inoperativos. Activa alertas de renovación y mantén tu correo de contacto actualizado.
- **¿Necesito el correo más caro desde el primer día?** No. Empieza con una o dos direcciones claras (`hola@` o `contacto@`) en un servicio fiable y con copias de seguridad.

## Ejercicio práctico del módulo

Dedica 15 minutos a completar tu **mapa de propiedad web** (si aún no tienes web, úsalo como guía de compra):

1. Nombre de dominio deseado (y alternativa si está ocupado) y titular legal.
2. Proveedor elegido para dominio, hosting y correo profesional (anotando precio del primer año y de renovación).
3. Fecha de renovación prevista y persona responsable dentro del negocio.
4. Confirmación de si tienes acceso de administrador con doble verificación (2FA) a cada cuenta.
