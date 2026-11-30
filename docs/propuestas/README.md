# Propuestas de diseño

Cuatro direcciones visuales para el sitio. Comparten contenido, navegación, panel y funciones; solo cambia la capa
visual. Respaldo para enviar: [MSA-propuestas-de-diseno.pdf](MSA-propuestas-de-diseno.pdf) (fuente: [index.html](index.html)).

| | Propuesta | Concepto | `data-design` |
| --- | --- | --- | --- |
| A | **Impacto** | Fiel a su Instagram: azul intenso, mayúsculas gruesas (Montserrat 900), cortes diagonales y trama de puntos | `impacto` |
| B | **Cercana** | Paneles y tarjetas redondeadas, mucho aire, Outfit, azul de MSA como único acento | `cercana` (por defecto) |
| C | **Editorial** | Serif (Playfair) con cursivas, esquinas rectas, líneas finas, fondo papel, portada clara, secciones numeradas | `editorial` |
| D | **Institucional** | Corporativa: IBM Plex Sans, portada dividida (texto/panel azul noche), títulos a la izquierda, filetes azules | `institucional` |

El código vive en `src/lib/designs.ts` (lista y textos), `src/components/DesignSwitcher.tsx` (selector y script que aplica
la propuesta antes de pintar) y al final de `src/app/(frontend)/globals.css` (tokens y reglas de cada propuesta).

## Presentar con el enlace de demo

1. Abrir **`<demo>/es/propuestas`**: muestra las cuatro con su captura y un botón "Ver propuesta".
2. Cada botón abre el sitio con esa propuesta. Se recorre normal (servicios, equipo, contacto…); la propuesta se mantiene.
3. Con el **selector A · B · C · D** (abajo) se cambia de propuesta en la misma página, al instante.

Enlaces directos: `<demo>/es?diseno=a` (o `b`, `c`, `d`, o el nombre: `impacto`, `cercana`…). `?diseno=reset` vuelve a la
propuesta por defecto. La elección se guarda en el navegador de quien mira.

La página `/propuestas` no se indexa en Google y se borra cuando MSA elija.

## Desplegar la demo

Igual que el sitio (ver README principal), con dos variables más en el servicio web, que se fijan al compilar:

| Variable | Valor para la demo |
| --- | --- |
| `NEXT_PUBLIC_DEMO` | `1` → el selector A · B · C · D está siempre visible |
| `NEXT_PUBLIC_DESIGN` | propuesta que ve quien entra sin elegir (vacío = `cercana`) |

Sin `NEXT_PUBLIC_DEMO` también funciona: el selector aparece en cuanto se entra por `/propuestas` o con `?diseno=`.

## Cuando MSA elija

- Fijar `NEXT_PUBLIC_DESIGN` con la elegida y quitar `NEXT_PUBLIC_DEMO`.
- Limpiar: borrar las reglas de las otras propuestas en `globals.css`, `DesignSwitcher.tsx`, el script de `layout.tsx`,
  `src/lib/designs.ts`, la página `propuestas/` y `public/propuestas/`; dejar los tokens de la elegida como valores base.
