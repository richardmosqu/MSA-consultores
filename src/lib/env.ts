// Entorno de prueba (Railway): NEXT_PUBLIC_DEMO=1 deja el sitio fuera de los buscadores mientras
// MSA lo revisa con fotos y contenido de ejemplo. En producción se quita (o se pone en 0).
export const isStaging = process.env.NEXT_PUBLIC_DEMO === '1'
