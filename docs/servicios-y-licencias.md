# Servicios, tipografías y licencias

Lista que se entrega al cierre (contrato, cláusula 7.5 f). Todo el software usado es de código abierto; no hay licencias
pagas por usuario.

## Servicios externos

| Servicio | Para qué | Cuenta |
| --- | --- | --- |
| Railway | Hosting del sitio y del panel, base de datos Postgres y Bucket de fotos | Hoy: proyecto de prueba; en producción, a nombre de MSA |
| GitHub | Repositorio del código | Se transfiere a una cuenta de MSA al cierre (cláusula 7.6) |
| Resend | Envío del aviso por correo del formulario de contacto | A nombre de MSA (pendiente) |
| Google Calendar / Tilín | Agenda de citas (enlace "Agendar") | De MSA |
| Google Analytics 4 y Search Console | Analítica (solo con consentimiento de cookies) y SEO | A nombre de MSA (pendiente) |
| WhatsApp (wa.me) | Botón flotante y mensajes por página | Número de MSA |
| Google Maps | Enlace "Cómo llegar" | — |

## Tipografías

| Fuente | Uso | Licencia |
| --- | --- | --- |
| Plus Jakarta Sans | Titulares y texto | SIL Open Font License 1.1 |
| Playfair Display | Logotipo provisional | SIL Open Font License 1.1 |

Se sirven desde el propio sitio (paquetes @fontsource), sin depender de Google Fonts.

## Software principal

| Paquete | Versión | Licencia |
| --- | --- | --- |
| Next.js | 16.4.6 | MIT |
| React | 19.2.9 | MIT |
| Payload CMS (+ db-postgres, richtext-lexical, storage-s3, plugin-seo, live-preview) | 3.94.2 | MIT |
| Tailwind CSS | 4.3.5 | MIT |
| sharp (procesamiento de imágenes) | 0.35.4 | Apache 2.0 |
| PostgreSQL | 18 (Railway) | PostgreSQL License |

## Imágenes

Las fotos de ejemplo (`public/demo`) son de Unsplash (licencia Unsplash: uso libre, sin atribución obligatoria) y se
reemplazan por las de MSA. Los retratos de ejemplo no deben usarse en producción junto a nombres reales.
