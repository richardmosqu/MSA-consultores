# Preguntas abiertas

Actualizado: 3 dic 2026 (MSA eligió la propuesta B · Cercana; el sitio ya usa solo B).

## Notas del cliente sobre la propuesta B · Cercana (elegida)

- [x] **Tipografía más corporativa, amigable y cercana.** Hecho: Plus Jakarta Sans en titulares (seminegrita) y texto,
      en lugar de Outfit + Manrope.
- [ ] **Base y descripción de los servicios de cada área.** Pendiente de que MSA la envíe. Al recibirla, reemplaza la
      descripción, "Qué hacemos" y preguntas frecuentes de ejemplo de las 7 áreas (`src/seed/content-extra.ts` o el panel).
- [ ] **Fotos del personal.** Pendiente de que MSA las envíe. Hoy los retratos del equipo son de ejemplo (Unsplash).

## Para MSA — contenido que contradice o falta

- [ ] **¿18 o 25 años?** El Excel dice "más de 18 años de experiencia"; el brief de la reunión decía +25. El sitio usa **18** (texto del Excel) hasta que lo confirmen.
- [ ] **Dirección.** El Excel dice "Área Bancaria — P.H. Oceania Torre 2000, Piso 23, Oficina 23A"; Instagram dice "Oceanía Business Center, Punta Pacífica". ¿Cuál va? ¿Tienen el enlace de Google Maps?
- [x] **WhatsApp.** Resuelto por el contrato (Anexo A, punto 5): +507 6090-8626. Ya está en el sitio. ¿Cada departamento tiene su propio número?
- [ ] **"OPERATIVO".** En Inicio piden botones "FISCAL - LEGAL - RRHH - OPERATIVO - ACTIVOS PRODUCTIVOS", pero no hay un servicio "Operativo" (sí un grupo "Operaciones" en el equipo). ¿Es un área de servicio más o se refiere a otra?
- [ ] **Horario de atención** de la oficina (no viene en el Excel).
- [ ] **Intro de "Cultura MSA"** (la celda está vacía; hoy usamos el texto de "Cultura organizacional").

## Para MSA — insumos pendientes (según las notas del Excel)

- [ ] **Fotos para el diseño nuevo** (lo más urgente): una foto horizontal del equipo en la oficina para la portada, 2–3 fotos de ambiente (reuniones, oficina) para las tarjetas, y retratos individuales con fondo neutro. Mejor los originales en alta, no capturas de Instagram.
- [ ] **Listado de servicios por área** (Nahi → corporativo). Cada área ya tiene su página; falta el detalle de "qué incluye".
- [ ] **Perfiles del equipo**: bosquejo de perfiles (Nahi), perfil de Mateos (Mili), fotos pendientes (Mili). Hoy hay 5 perfiles provisionales tomados de "Meet our team" de Instagram, sin foto.
- [ ] **Foto de todo el equipo** (Nahi) para la portada.
- [ ] **Casos de éxito** (Mili). Hoy la página muestra la intro y los 2 testimonios del Excel.
- [ ] **Logo en vector** (SVG, AI o PDF). El del sitio es una recreación provisional.
- [ ] **Logos de Thrifty y Concretex** (y autorización para usarlos) para los testimonios.
- [ ] **Redes**: LinkedIn, Facebook, TikTok, YouTube (hoy solo Instagram).
- [ ] **Política de privacidad**: hay un borrador; debe revisarlo el equipo legal de MSA.
- [ ] ¿Quién valida las traducciones al inglés, portugués e italiano? El contenido ya está traducido (`src/seed/translations/*.json`)
      con términos a confirmar: "Presidencia" → *Executive Office* / *Presidência* / *Presidenza*; "Fiscal y Tributario" →
      *Tax Advisory* / *Fiscal e Tributário* / *Fisco e tributi*; "Legal Corporativo" → *Corporate Law* / *Jurídico
      Corporativo* / *Legale societario*; "Activos Productivos" → *Productive Assets* / *Ativos Produtivos* / *Asset produttivi*.
- [ ] ¿Quién administra el dominio msaconsultores.com? ¿Tienen correo en ese dominio? (no romper los registros MX al migrar)

## Para MSA — navegación

- [ ] **Blog / alertas.** El Excel no menciona blog, pero en Instagram publican mucho contenido de alertas fiscales. Lo dejamos en el menú como "Blog" (alertas, artículos y actividades del equipo; las actividades también salen en "Cultura MSA"). ¿Lo mantienen en el menú o solo en el footer?

## Para MSA — contenido de ejemplo de las propuestas

Para que las propuestas se vean como sitios completos, el demo trae contenido que **no viene del Excel**
(redactado de forma general en `src/seed/content-extra.ts`, editable en el panel). Hay que validarlo o reemplazarlo:

- [ ] **Detalle de cada servicio**: descripción, lista "Qué hacemos" y preguntas frecuentes de las 7 áreas.
- [ ] **Blog**: 9 publicaciones de ejemplo (alertas, artículos y actividades) basadas en temas de su Instagram.
- [ ] **Sectores** que atienden (hoy: comercio, construcción, logística, turismo, agroindustria, servicios profesionales).
- [ ] **Proceso de trabajo** (Diagnóstico → Plan → Ejecución → Seguimiento) y **trayectoria** en Nosotros.
- [ ] **Horario de oficina** (asumido: lunes a viernes, 8:00 a. m. – 5:00 p. m.; lo usa el indicador "Abierto ahora").
- [ ] **Calendario fiscal** de la portada: ITBMS (día 15), décimo tercer mes (15 abr/ago/dic), impuesto estimado
      (30 jun, 30 sep, 31 dic), renta personas naturales (15 mar) y jurídicas (31 mar). ¿Agregan o quitan fechas?
- [ ] **Fotos**: todas son de ejemplo (Unsplash), incluidos los retratos del equipo. Necesitamos las fotos reales.

## Tilín (agenda por departamento)

- [ ] MSA pide agendar **por departamento**: Presidencia Estratégica, Fiscal y Tributario, Recursos Humanos, Legal Corporativo, Finanzas y Auditoría (y Compliance en contacto). ¿Se modela cada uno como un servicio de Tilín o como un profesional (`staff_id`)?
- [ ] Enlace de la página de reservas de MSA en Tilín (plan B mientras no esté la API). Hoy "Agendar" lleva al formulario de contacto.
- [ ] Duración, precio y % de anticipo por departamento. ¿Consulta inicial gratis?
- [ ] ¿Reuniones presenciales, por videollamada o ambas? ¿Con qué herramienta?
- [ ] Idiomas del checkout y correos de Tilín (EN/PT/IT) y `return_url` hacia el sitio.
- [ ] KYB de MSA en Tilín y comisión por cobro.

## Para MSA — urgente

- [ ] **El sitio actual msaconsultores.com está caído** (3 dic 2026): todas las páginas muestran "Ha habido un error
      crítico en esta web" de WordPress (sus plugins piden PHP 8.3 y el servidor tiene uno anterior). Conviene avisar a
      MSA y a quien administre ese hosting. Antes del lanzamiento hay que respaldarlo igual (Anexo A, punto 10).
- [ ] **Dónde vive el sitio nuevo.** El contrato habla de su hosting actual (PHP/WordPress), que no puede correr este
      sitio (Node + Postgres). Recomendado: Railway en una cuenta a nombre de MSA (ver docs/lanzamiento.md).
- [ ] **Usuarios del panel:** crear a Militza Carrera y Nahi González como administradoras (Anexo A, punto 4).
- [ ] **Respaldos automáticos:** requieren el plan Pro de Railway; mientras tanto, respaldo manual
      (docs/administracion-y-respaldos.md).

## Para nosotros

- [ ] ¿A nombre de quién se emite la factura? ¿Se cobra ITBMS?
- [x] Cuenta de Railway y almacenamiento de fotos: Bucket de Railway (`media`) conectado al panel (en lugar de R2).
- [ ] **Crear el usuario administrador del panel** (el primero que entra a `/admin` queda como administrador).
- [ ] Clave de **Resend** para que los mensajes del formulario lleguen por correo (hoy se guardan en el panel, en
      *Contactos → Mensajes de contacto*). Hace falta un dominio de envío verificado (idealmente msaconsultores.com).
