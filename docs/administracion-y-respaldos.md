# Administración y respaldos del sitio

Guía breve para quien administre el sitio (contrato, cláusula 7.5 e). Para editar contenido, ver
[guia-del-panel.md](guia-del-panel.md).

## Cómo está armado

| Pieza | Dónde | Qué guarda |
| --- | --- | --- |
| Sitio + panel | Railway, servicio `web` (se despliega solo desde el repositorio de GitHub) | Código: no guarda datos |
| Base de datos | Railway, servicio `Postgres` (volumen `postgres-volume`) | Textos, páginas, servicios, equipo, blog, usuarios, mensajes |
| Fotos subidas | Railway, Bucket `media` (S3) | Todas las imágenes del panel |
| Fotos de ejemplo | Repositorio (`public/demo`) | Solo para la fase de prueba |

## Respaldos

**Base de datos.** Con el plan Pro de Railway: servicio `Postgres` → Backups → activar diarios y semanales (también se
pueden restaurar desde ahí). Sin plan Pro, respaldo manual con la CLI de Railway y `pg_dump`:

```bash
railway link   # elegir el proyecto msa-consultores
railway run --service Postgres -- sh -c 'pg_dump "$DATABASE_PUBLIC_URL" --no-owner --format=custom --file=msa-$(date +%F).dump'
```

(Requiere `pg_dump` instalado en la computadora; `railway run` le pasa las variables del servicio.)

Restaurar (en una base vacía): `pg_restore --no-owner --clean --dbname "<URL de la base>" msa-AAAA-MM-DD.dump`.

**Fotos.** El bucket se copia con cualquier cliente S3 (por ejemplo `aws s3 sync` o rclone) usando las credenciales de
Railway → Bucket `media` → Credentials.

**Recomendación:** respaldo semanal de la base y del bucket mientras no haya plan Pro, y uno antes de cada cambio grande.

## Tareas frecuentes

- **Crear o quitar usuarios del panel:** Ajustes → Usuarios (solo administradores).
- **Cambiar WhatsApp, teléfonos, dirección, horario, redes o la agenda:** Ajustes → Ajustes del sitio.
- **Ver mensajes del formulario:** Contactos → Mensajes de contacto (también llegan por correo cuando Resend está activo).
- **Algo no se ve actualizado:** al guardar en el panel el sitio se renueva solo; si no, un nuevo despliegue en Railway
  (servicio `web` → Redeploy) lo fuerza.

## Actualizaciones técnicas

- Dependencias: `pnpm up` en una rama, `pnpm typecheck`, `pnpm lint`, `pnpm build` y revisar el sitio de prueba.
- Cambios en la estructura del panel (campos, bloques): `pnpm payload migrate:create <nombre>`; las migraciones
  corren solas al desplegar.
