# Lanzamiento — lista de pasos

Sitio de prueba: https://msa-propuestas.up.railway.app · Panel: `/admin` · Lanzamiento según contrato: 15 dic 2026
(18 dic si aplica el corrimiento de la cláusula segunda).

## 0. Decisiones previas (MSA)

- [ ] **Dónde vive el sitio.** El contrato dice "hosting actual de EL CLIENTE", pero el sitio actual es un WordPress en
      hosting PHP (y en dic 2026 da error crítico en todas sus páginas). El sitio nuevo necesita Node 22 + Postgres +
      almacenamiento de fotos. Opciones:
      1. **Railway a nombre de MSA** (recomendado): se transfiere el proyecto actual a una cuenta de Railway de MSA
         (cláusula 12: cuentas a nombre de MSA). Para respaldos automáticos hace falta el plan Pro.
      2. Su hosting actual, solo si admite Node 22 y Postgres (poco probable en hosting compartido).
- [ ] **Agenda:** link de la agenda de Google Calendar de MSA (o de Tilín) — uno general o uno por departamento.
- [ ] **Correo del formulario:** cuenta de Resend a nombre de MSA y acceso a los DNS para verificar el dominio de envío.
- [ ] **Usuarios del panel:** crear a Militza Carrera y Nahi González como administradoras (Ajustes → Usuarios).

## 1. Antes del cambio de dominio

- [ ] Respaldo del sitio actual (archivos + base de WordPress) desde el hosting de MSA (Anexo A, punto 10).
- [ ] Contenido real cargado: fotos, servicios por área, perfiles, casos; quitar las fotos de ejemplo
      (`NEXT_PUBLIC_DEMO_PHOTOS=0`) cuando todo tenga foto propia.
- [ ] Traducciones EN/PT/IT validadas por MSA; política de privacidad validada por su equipo legal.
- [ ] Revisión final en celular (iPhone/Android) y computadora; visto bueno de MSA por correo.

## 2. Variables en Railway (servicio `web`)

| Variable | Prueba (hoy) | Producción |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | `https://msa-propuestas.up.railway.app` | `https://msaconsultores.com` |
| `NEXT_PUBLIC_DEMO` | `1` (fuera de Google) | quitar |
| `SEED_ON_START` | `1` | **quitar** (si no, el contenido de ejemplo podría pisar lo editado) |
| `NEXT_PUBLIC_DEMO_PHOTOS` | — | `0` cuando ya no haga falta ninguna foto de ejemplo |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | — | clave de Resend y remitente verificado (p. ej. `web@msaconsultores.com`) |
| `S3_*` | Bucket `media` | igual |

Las `NEXT_PUBLIC_*` se fijan al compilar: cambiarlas implica un nuevo despliegue (Railway lo hace solo).

## 3. Dominio (con autorización escrita de MSA, cláusula 12)

1. En Railway → servicio `web` → Settings → Domains: agregar `msaconsultores.com` y `www.msaconsultores.com`.
2. En el DNS del dominio: crear los registros que indique Railway (CNAME / ALIAS). **No tocar los MX** (correo).
3. Reportar a MSA por correo cada cambio de DNS con el valor anterior y el nuevo.
4. Esperar el certificado SSL y probar `https://msaconsultores.com/es`.

## 4. Después del cambio

- [ ] Search Console (cuenta de MSA): verificar el dominio y enviar `https://msaconsultores.com/sitemap.xml`.
- [ ] Revisar en Search Console las URLs viejas que den 404 y agregarlas a `src/lib/legacy-redirects.ts`.
- [ ] Google Analytics 4 (cuenta de MSA): pegar el ID en Ajustes del sitio → Analítica.
- [ ] Probar formulario de contacto, WhatsApp, agenda, cambio de idioma y vista previa del panel.
- [ ] Entregar el inventario de accesos (`docs/inventario-de-accesos.md`) por un medio seguro.
- [ ] Capacitación grabada de 1 hora para los usuarios del panel.
- [ ] Inicio de la garantía de 60 días.
