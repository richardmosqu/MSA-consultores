# Guía del panel — MSA Consultores

El panel está en **`<dominio>/admin`** (hoy: https://msa-propuestas.up.railway.app/admin). Todo lo que se guarda ahí se
ve en el sitio en unos segundos.

## Entrar y usuarios

- La primera vez que se abre el panel pide **crear el primer usuario**: ese usuario queda como **Administrador**.
- Desde **Ajustes → Usuarios** el administrador crea los demás: **Editor** (contenido) o **Administrador** (también usuarios
  y ajustes del sitio). Cada persona entra con su correo y contraseña.

## Idiomas

- Cada documento tiene un **selector de idioma** arriba (Español, English, Português, Italiano). El español es la base.
- Para traducir: cambiar el idioma en el selector, editar los textos y guardar. Si un texto queda vacío en otro idioma,
  el sitio muestra el español.
- Los nombres de personas, fotos, enlaces y el orden se comparten entre idiomas: se cambian una sola vez.

## Qué se edita dónde

| Sección del panel | Qué controla |
| --- | --- |
| **Contenido → Páginas** | Inicio, Nosotros, Casos de éxito, Cultura MSA y Privacidad. Cada página es una lista de **bloques** (portada, tarjetas, cifras, servicios, equipo, testimonios, galería, preguntas frecuentes, llamado a la acción…) que se pueden editar, reordenar (arrastrando), agregar o quitar. Una página nueva queda en `/es/<slug>`. |
| **Contenido → Servicios** | Las 7 áreas: nombre, resumen, descripción, lista **"Qué hacemos"**, preguntas frecuentes, foto, enlace de agenda propio y mensaje de WhatsApp de esa área. El orden del menú sale del campo *Orden*. |
| **Contenido → Equipo** y **Grupos del equipo** | Personas (foto, cargo, grupo, orden, LinkedIn, idiomas) y los grupos con su descripción (Presidencia / VP, Gerencias, Consultores…). |
| **Contenido → Blog y actividades** | Artículos, alertas y actividades del equipo: título, resumen, contenido, portada, categoría, fecha, galería (actividades) y *servicio relacionado* (muestra el botón para agendar esa área). Las actividades también salen en Cultura MSA. |
| **Contenido → Testimonios** | Cita, nombre, cargo, empresa y logo. |
| **Ajustes → Ajustes del sitio** | Teléfonos, correo, dirección, enlace de Google Maps, horario, sedes, **departamentos** (enlace de agenda y WhatsApp de cada uno), WhatsApp general y su mensaje, cómo funciona "Agendar" (Tilín o contacto), redes sociales y Google Analytics. |
| **Contactos → Mensajes de contacto** | Lo que llega por el formulario de contacto. |

**Títulos con palabras destacadas:** lo que se escribe entre asteriscos se pinta en azul. Ejemplo: `Tu empresa en *orden*`.

## Fotos

- Se suben en cualquier campo de imagen (o en **Contenido → Imágenes**). Formatos: JPG o PNG, idealmente de 2000 px de ancho o más.
- **Retratos del equipo:** verticales (4:5), fondo neutro, la cara en el tercio superior.
- **Portadas y tarjetas:** horizontales. Al subir una foto se puede marcar el **punto de interés** (dónde está la cara o lo
  importante) para que no se corte al adaptarla a cada tamaño.
- Completar siempre el **texto alternativo** (una frase que describa la foto): ayuda a la accesibilidad y a Google.
- Mientras una persona, servicio o artículo no tenga foto propia, el sitio muestra una **foto de ejemplo**. Al subir la
  real, la de ejemplo desaparece sola.

## Publicar

- **Guardar borrador** guarda sin publicar (Páginas y Blog). **Publicar** lo pone en el sitio.
- Cada documento guarda **versiones**: desde la pestaña *Versiones* se puede ver y restaurar una anterior.
- La fecha de un artículo decide su orden en el blog (el más nuevo primero).

## Cosas a evitar

- No cambiar el **slug** de las páginas fijas (`inicio`, `nosotros`, `casos-de-exito`, `cultura-msa`, `privacidad`): el
  menú las busca por ese nombre.
- No borrar servicios o personas para "ocultarlos" sin avisar: los enlaces que apuntaban a ellos dejarían de funcionar.
