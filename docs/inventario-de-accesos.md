# Inventario de accesos — plantilla

Se entrega el día del lanzamiento y cada vez que MSA lo pida (contrato, cláusula 12.6), **por un medio seguro** (gestor
de contraseñas compartido o enlace de un solo uso), nunca como texto en un correo. Este archivo es solo la plantilla:
**no escribir contraseñas ni claves aquí**.

| Servicio | URL de acceso | Usuario / cuenta (a nombre de MSA) | Dónde está la credencial | Notas |
| --- | --- | --- | --- | --- |
| Registrador del dominio msaconsultores.com | | | | Renovación: |
| DNS | | | | Registros MX: no tocar |
| Hosting (Railway) | https://railway.com | | | Plan: |
| Base de datos (Postgres en Railway) | — | — | Variables del servicio `Postgres` | |
| Bucket de fotos (`media`) | — | — | Railway → Bucket → Credentials | |
| Panel del sitio | https://msaconsultores.com/admin | Militza Carrera, Nahi González | | Roles: administrador |
| Correo corporativo | | | | No incluido en el contrato |
| Resend (avisos del formulario) | https://resend.com | | | Dominio de envío verificado: |
| Google Analytics 4 | https://analytics.google.com | | | ID de medición: |
| Google Search Console | https://search.google.com/search-console | | | |
| Google Calendar / Tilín (agenda) | | | | |
| Repositorio (GitHub) | | | | Transferencia al cierre |
| Certificado SSL | Automático en Railway | — | — | |
