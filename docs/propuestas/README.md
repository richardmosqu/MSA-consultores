# Propuestas de diseño

Cuatro direcciones visuales para el sitio. Comparten contenido, navegación, panel y funciones; solo cambia la capa
visual. Respaldo para enviar: [MSA-propuestas-de-diseno.pdf](MSA-propuestas-de-diseno.pdf) (fuente: [index.html](index.html)).

| | Propuesta | Concepto | `data-design` | Cómo está hecha |
| --- | --- | --- | --- | --- |
| A | **Impacto** | Fiel a su Instagram: azul intenso, mayúsculas gruesas (Montserrat 900), cortes diagonales y trama de puntos | `impacto` | CSS sobre los bloques generales |
| B | **Cercana** | Paneles y tarjetas redondeadas, mucho aire, Plus Jakarta Sans, azul de MSA como único acento | `cercana` (por defecto) | Bloques generales |
| C | **Confianza** | Firma de asesoría financiera: portada azul noche con retícula y panel de cumplimiento (resumen, vencimientos, asesor), banda de cifras y clientes, soluciones por etapa, servicios en retícula con borde fino, actualidad fiscal; serifa (Source Serif) + Inter, grises fríos | `confianza` | Bloques propios en `src/designs/confianza.tsx` + CSS |
| D | **Dinámica** | Ref. theClose / MoneyHub / Malloy: degradado azul, condensadas (Barlow Condensed), acento azul hielo, panel "¿Qué necesita tu empresa?", bento con cifras y gráficos, equipo en círculos con estrella, banda azul hielo de cierre | `dinamica` | Bloques propios en `src/designs/dinamica.tsx` + CSS |

Piezas: `src/lib/designs.ts` (lista y textos), `src/lib/design-server.ts` (lee la cookie), `src/designs/index.ts`
(qué bloques reemplaza cada propuesta), `src/designs/NeedsExplorer.tsx` + `needs.ts` (herramienta por etapa de C y D; textos
de propuesta a validar con MSA). Los artículos de "Actualidad fiscal" de C son ejemplos con temas de su Instagram
mientras no haya publicaciones en el blog, `src/components/DesignSwitcher.tsx` y el final de `src/app/(frontend)/globals.css`.

La propuesta activa viaja en la cookie `msa-design`; el servidor arma la página con los bloques de esa propuesta. Por eso,
**durante la fase de propuestas el sitio se renderiza en cada visita** (`dynamic = 'force-dynamic'` en el layout).

## Presentar con el enlace de demo

1. Abrir **`<demo>/es/propuestas`**: muestra las cuatro con su captura y un botón "Ver propuesta".
2. Cada botón abre el sitio con esa propuesta. Se recorre normal (servicios, equipo, contacto…); la propuesta se mantiene.
3. Con el **selector A · B · C · D** (abajo) se cambia de propuesta en la misma página, al instante.

Enlaces directos: `<demo>/es?diseno=a` (o `b`, `c`, `d`, o el nombre: `impacto`, `cercana`…). `?diseno=reset` vuelve a la
propuesta por defecto. La elección se guarda (cookie) en el navegador de quien mira.

La página `/propuestas` no se indexa en Google y se borra cuando MSA elija.

## Desplegar la demo

Igual que el sitio (ver README principal), con dos variables más en el servicio web, que se fijan al compilar:

| Variable | Valor para la demo |
| --- | --- |
| `NEXT_PUBLIC_DEMO` | `1` → el selector A · B · C · D está siempre visible |
| `NEXT_PUBLIC_DESIGN` | propuesta que ve quien entra sin elegir (vacío = `cercana`) |
| `SEED_ON_START` | `1` → carga el contenido inicial al arrancar si la base está vacía o si subió `SEED_VERSION` (src/seed/seed.ts). **Quitarlo cuando MSA empiece a editar en el panel**, o el contenido de ejemplo pisará sus cambios en el siguiente cambio de versión |
| `NEXT_PUBLIC_DEMO_PHOTOS` | `0` → oculta las fotos de ejemplo (por defecto se muestran donde no hay foto propia) |

Sin `NEXT_PUBLIC_DEMO` también funciona: el selector aparece en cuanto se entra por `/propuestas` o con `?diseno=`.

## Cuando MSA elija

- Si es C o D: pasar sus bloques a ser los generales (o al panel como bloques nuevos) y los textos de `needs.ts` al panel.
- Quitar la cookie y el selector: `design-server.ts`, `DesignSwitcher.tsx`, el redireccionamiento `?diseno=` de `proxy.ts`,
  `src/designs/index.ts`, la página `propuestas/` y `public/propuestas/`; dejar los tokens de la elegida como valores base.
- Volver a caché (ISR): en el layout `revalidate = 3600` y `generateStaticParams = async () => []` (también en las páginas
  con `[slug]`), y quitar `dynamic = 'force-dynamic'`.
