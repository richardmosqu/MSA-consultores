# Propuestas de diseño (archivo)

> **Decisión: MSA eligió la propuesta B · Cercana** (dic 2026), con un ajuste: tipografía más corporativa y cercana
> (Plus Jakarta Sans). El sitio ya usa solo B (`src/designs/cercana`). El código de A, C y D, el selector y la página
> `/propuestas` se retiraron; quedan en el historial de git (commit `3ad9110` y anteriores) por si hiciera falta volver a verlos.

Cuatro direcciones visuales que se presentaron sobre el mismo sitio. Respaldo:
[MSA-propuestas-de-diseno.pdf](MSA-propuestas-de-diseno.pdf) (fuente: [index.html](index.html)).

| | Propuesta | Concepto | `data-design` | Cómo está hecha |
| --- | --- | --- | --- | --- |
| A | **Impacto** | Fiel a su Instagram: azul intenso, mayúsculas gruesas (Montserrat 900), cortes diagonales y trama de puntos | `impacto` | CSS sobre los bloques generales |
| B | **Cercana** | Paneles y tarjetas redondeadas, mucho aire, Plus Jakarta Sans, azul de MSA como único acento | `cercana` (por defecto) | Bloques generales |
| C | **Confianza** | Firma de asesoría financiera: portada azul noche con retícula y panel de cumplimiento (resumen, vencimientos, asesor), banda de cifras y clientes, soluciones por etapa, servicios en retícula con borde fino, actualidad fiscal; serifa (Source Serif) + Inter, grises fríos | `confianza` | Bloques propios en `src/designs/confianza.tsx` + CSS |
| D | **Dinámica** | Ref. theClose / MoneyHub / Malloy: degradado azul, condensadas (Barlow Condensed), acento azul hielo, panel "¿Qué necesita tu empresa?", bento con cifras y gráficos, equipo en círculos con estrella, banda azul hielo de cierre | `dinamica` | Bloques propios en `src/designs/dinamica.tsx` + CSS |
