// Contenido de EJEMPLO para la fase de propuestas (no viene del Excel de MSA): detalle de servicios,
// publicaciones del blog, proceso de trabajo, sectores y preguntas frecuentes. Redactado de forma
// general y prudente; MSA lo revisa, corrige o reemplaza desde el panel.
import { doc, h, p, ul } from './lexical'

type ServiceExtra = { body: ReturnType<typeof doc>; features: string[]; faq: { question: string; answer: string }[] }

export const serviceExtras: Record<string, ServiceExtra> = {
  'fiscal-y-tributario': {
    body: doc(
      p(
        'El área fiscal acompaña a tu empresa en todo el ciclo tributario: desde la planificación hasta la presentación de declaraciones y la atención de requerimientos de la Dirección General de Ingresos (DGI). Cada cliente tiene su propio calendario de cumplimiento, para que ninguna obligación se quede atrás.',
      ),
      p(
        'Nuestro enfoque es preventivo: revisamos la operación, identificamos riesgos y proponemos estructuras que ordenen la carga fiscal dentro del marco legal.',
      ),
    ),
    features: [
      'Planificación fiscal y estructuración tributaria',
      'Declaraciones de renta de personas naturales y jurídicas',
      'Declaración y pago mensual del ITBMS',
      'Implementación de la facturación electrónica',
      'Atención de fiscalizaciones y requerimientos de la DGI',
      'Trámites y certificaciones ante la DGI',
    ],
    faq: [
      {
        question: '¿Pueden llevar el cumplimiento fiscal mensual de mi empresa?',
        answer:
          'Sí. Preparamos y presentamos las declaraciones periódicas, como el ITBMS, llevamos el calendario de vencimientos y te avisamos con anticipación de cada obligación.',
      },
      {
        question: '¿Qué hago si recibo un requerimiento de la DGI?',
        answer:
          'Escríbenos apenas lo recibas. Revisamos el requerimiento, reunimos la documentación de soporte y preparamos la respuesta dentro del plazo, acompañándote durante todo el proceso.',
      },
      {
        question: '¿Atienden también a personas naturales?',
        answer: 'Sí. Asesoramos tanto a empresas como a personas naturales con actividades comerciales o profesionales.',
      },
    ],
  },
  auditoria: {
    body: doc(
      p(
        'Nuestras auditorías dan a socios, juntas directivas y entidades financieras una visión confiable de la información de la empresa. Combinamos la revisión financiera con la operativa para encontrar oportunidades de mejora, no solo hallazgos.',
      ),
      p('Coordinamos el trabajo de campo para no interrumpir la operación y presentamos los resultados de forma clara y accionable.'),
    ),
    features: [
      'Auditoría de estados financieros',
      'Auditoría operativa y de procesos',
      'Evaluación del control interno',
      'Auditorías especiales y procedimientos acordados',
      'Conteos físicos de inventario',
      'Informes para bancos, socios y juntas directivas',
    ],
    faq: [
      {
        question: '¿Cada cuánto conviene auditar los estados financieros?',
        answer:
          'Lo habitual es una auditoría anual, al cierre del período fiscal. Algunas empresas la complementan con revisiones intermedias para decidir con información al día.',
      },
      {
        question: '¿Qué necesito preparar para una auditoría?',
        answer:
          'Al inicio te compartimos una lista de requerimientos —balances, conciliaciones, contratos y soportes principales— y acordamos un calendario de trabajo.',
      },
    ],
  },
  'recursos-humanos': {
    body: doc(
      p(
        'Acompañamos a las empresas en la gestión integral de su capital humano: cumplimiento laboral, planillas, cultura organizacional y desarrollo del talento, siempre alineados al Código de Trabajo y a las necesidades del negocio.',
      ),
    ),
    features: [
      'Elaboración y revisión de planillas',
      'Cálculo de prestaciones, vacaciones y décimo tercer mes',
      'Contratos, reglamento interno y políticas',
      'Reclutamiento y selección',
      'Evaluación del desempeño y clima laboral',
      'Capacitación y desarrollo de líderes',
    ],
    faq: [
      {
        question: '¿Pueden encargarse de la planilla de mi empresa?',
        answer:
          'Sí. Calculamos la planilla, las cuotas y las prestaciones, y preparamos los reportes para que la empresa cumpla a tiempo.',
      },
      {
        question: '¿Ayudan a redactar el reglamento interno de trabajo?',
        answer: 'Sí. Lo elaboramos o actualizamos según la operación de la empresa y te acompañamos en su aprobación y divulgación.',
      },
    ],
  },
  'legal-corporativo': {
    body: doc(
      p(
        'Brindamos acompañamiento jurídico en la vida corporativa de la empresa: constitución, gobierno corporativo, contratos y cumplimiento regulatorio, con una visión práctica orientada a proteger el negocio.',
      ),
    ),
    features: [
      'Constitución de sociedades y fundaciones',
      'Actas, reformas al pacto social y libros corporativos',
      'Redacción y revisión de contratos',
      'Asesoría regulatoria y licencias',
      'Debida diligencia legal',
      'Apoyo jurídico en temas tributarios y laborales',
    ],
    faq: [
      {
        question: '¿Pueden revisar un contrato antes de firmarlo?',
        answer: 'Sí. Revisamos el contrato, señalamos los riesgos y proponemos cambios para que firmes con tranquilidad.',
      },
      {
        question: '¿Ayudan con las obligaciones corporativas anuales?',
        answer: 'Te ayudamos a mantener al día las actas, los registros y las obligaciones corporativas de tus sociedades.',
      },
    ],
  },
  compliance: {
    body: doc(
      p(
        'Diseñamos e implementamos programas de cumplimiento que protegen a la empresa frente a riesgos regulatorios y reputacionales, incluida la prevención del blanqueo de capitales para quienes son sujetos obligados.',
      ),
    ),
    features: [
      'Programas y manuales de cumplimiento',
      'Prevención del blanqueo de capitales (Ley 23 de 2015)',
      'Debida diligencia de clientes y proveedores',
      'Matrices de riesgo y controles internos',
      'Capacitación del personal',
      'Acompañamiento al oficial de cumplimiento',
    ],
    faq: [
      {
        question: '¿Mi empresa necesita un programa de cumplimiento?',
        answer:
          'Depende de la actividad. Si tu empresa es sujeto obligado, la ley exige políticas y controles específicos; aun cuando no lo sea, un programa de cumplimiento reduce riesgos y genera confianza.',
      },
      {
        question: '¿Ofrecen capacitaciones para el equipo?',
        answer: 'Sí. Diseñamos capacitaciones prácticas, adaptadas al rol de cada persona dentro de la organización.',
      },
    ],
  },
  'activos-productivos': {
    body: doc(
      p(
        'Validamos, controlamos y analizamos los activos de la empresa para que la información contable refleje la realidad y cada activo aporte a la operación.',
      ),
    ),
    features: [
      'Inventario y verificación física de activos fijos',
      'Conciliación con los registros contables',
      'Etiquetado y control de activos',
      'Análisis de depreciación y vida útil',
      'Informes para auditoría y toma de decisiones',
    ],
    faq: [
      {
        question: '¿Por qué verificar los activos fijos?',
        answer:
          'Con el tiempo, los registros se alejan de la realidad. Una verificación periódica evita diferencias en los estados financieros y ayuda a planificar inversiones.',
      },
    ],
  },
  'finanzas-y-consultoria-estrategica': {
    body: doc(
      p(
        'Convertimos los números de la empresa en decisiones: análisis financiero, presupuestos, proyecciones y valuaciones para crecer sobre una base sólida.',
      ),
    ),
    features: [
      'Análisis e interpretación de estados financieros',
      'Presupuestos y proyecciones financieras',
      'Valuación de empresas',
      'Flujo de caja y capital de trabajo',
      'Preparación de estados financieros',
      'Acompañamiento en financiamiento bancario',
    ],
    faq: [
      {
        question: '¿Pueden preparar la información que pide el banco?',
        answer:
          'Sí. Preparamos estados financieros, proyecciones y flujos de caja con el detalle que suelen pedir las entidades financieras.',
      },
      {
        question: '¿Trabajan con empresas pequeñas?',
        answer:
          'Sí. Adaptamos el alcance a cada etapa: desde empresas que empiezan a ordenar sus números hasta grupos con varias sociedades.',
      },
    ],
  },
}

export type PostSeed = {
  slug: string
  title: string
  excerpt: string
  category: 'articulos' | 'noticias' | 'actividades'
  publishedAt: string
  service?: string
  content: ReturnType<typeof doc>
}

const closing = p('Este artículo es informativo y no sustituye una asesoría. Si quieres revisar tu caso, agenda una consultoría o escríbenos por WhatsApp.')

export const posts: PostSeed[] = [
  {
    slug: 'calendario-fiscal-fin-de-ano',
    title: 'Cierre de año: fechas fiscales y laborales que no puedes olvidar',
    excerpt: 'Diciembre concentra varias obligaciones. Repasa el calendario y llega al nuevo año con todo en orden.',
    category: 'noticias',
    publishedAt: '2026-11-28T14:00:00.000Z',
    service: 'fiscal-y-tributario',
    content: doc(
      p('El cierre del año es el momento de ordenar pagos, declaraciones y planillas. Estas son algunas fechas de referencia que conviene tener presentes:'),
      ul([
        'ITBMS: declaración y pago dentro de los primeros 15 días de cada mes.',
        'Décimo tercer mes: la tercera partida se paga el 15 de diciembre.',
        'Impuesto estimado: la última partida del año vence el 31 de diciembre.',
        'Declaraciones de renta: personas naturales hasta el 15 de marzo y personas jurídicas hasta el 31 de marzo.',
      ]),
      h('Consejo práctico'),
      p('Revisa con tiempo la documentación de soporte y concilia tus registros antes del cierre. Si alguna fecha cae en un día no hábil, el plazo puede correrse: confírmalo con tu asesor.'),
      closing,
    ),
  },
  {
    slug: 'factura-electronica-36000',
    title: '¿Superas los B/. 36,000 anuales? Lo que cambia con la factura electrónica',
    excerpt: 'Si tus ingresos brutos anuales superan este monto, la facturación electrónica deja de ser opcional. Qué revisar para hacer la transición sin contratiempos.',
    category: 'noticias',
    publishedAt: '2026-11-24T14:00:00.000Z',
    service: 'fiscal-y-tributario',
    content: doc(
      p('La facturación electrónica es hoy la forma estándar de documentar las ventas en Panamá. Para los contribuyentes cuyos ingresos brutos anuales superan los B/. 36,000, su adopción es obligatoria según el calendario establecido por la DGI.'),
      h('¿Qué debes revisar?'),
      ul([
        'Si tu actividad y tus ingresos te colocan dentro de la obligación.',
        'Qué opción de emisión se adapta mejor a tu volumen de facturas.',
        'Cómo se integra la factura electrónica con tu contabilidad y tu inventario.',
        'La capacitación de las personas que facturan.',
      ]),
      h('Cómo te acompañamos'),
      p('Evaluamos tu caso, te ayudamos a elegir la alternativa adecuada y acompañamos la implementación para que la transición no afecte tu operación.'),
      closing,
    ),
  },
  {
    slug: 'informe-03-y-planilla-sipe',
    title: 'Informe 03 de la DGI y planilla SIPE: cómo se relacionan y cuándo se presentan',
    excerpt: 'Dos reportes que muchas empresas confunden. Para qué sirve cada uno y por qué deben cuadrar entre sí.',
    category: 'articulos',
    publishedAt: '2026-11-12T14:00:00.000Z',
    service: 'recursos-humanos',
    content: doc(
      p('La planilla que se reporta mensualmente a la Caja de Seguro Social a través del SIPE y el Informe 03 que se presenta a la DGI describen la misma realidad: lo que la empresa paga a sus colaboradores y lo que retiene.'),
      h('Por qué deben coincidir'),
      p('Cuando las cifras de ambos reportes no cuadran, aumentan las probabilidades de requerimientos y ajustes. Revisar la consistencia durante el año evita sorpresas al cierre.'),
      ul(['Concilia salarios, bonificaciones y prestaciones reportadas.', 'Verifica las retenciones del impuesto sobre la renta.', 'Documenta cualquier ajuste o corrección.']),
      closing,
    ),
  },
  {
    slug: 'trabajo-en-dias-feriados',
    title: '¿Tu empresa trabaja en días feriados? Recargos y excepciones según la ley',
    excerpt: 'Noviembre y diciembre traen varias fechas patrias. Lo que debes saber antes de programar turnos.',
    category: 'noticias',
    publishedAt: '2026-11-03T14:00:00.000Z',
    service: 'recursos-humanos',
    content: doc(
      p('El Código de Trabajo establece que el trabajo en días de fiesta o duelo nacional se remunera con un recargo sobre el salario ordinario. Antes de programar turnos en estas fechas, conviene revisar quiénes deben laborar y cómo se calculará el pago.'),
      h('Puntos a revisar'),
      ul(['Qué fechas son de fiesta o duelo nacional.', 'Las actividades que por su naturaleza no pueden detenerse.', 'El registro de horas y el cálculo del recargo en la planilla.']),
      closing,
    ),
  },
  {
    slug: 'decimo-tercer-mes',
    title: 'Décimo tercer mes: cómo se calcula y cuándo se paga',
    excerpt: 'Se paga en tres partidas al año. Te explicamos el cálculo y te dejamos una calculadora para estimarlo.',
    category: 'articulos',
    publishedAt: '2026-10-20T14:00:00.000Z',
    service: 'recursos-humanos',
    content: doc(
      p('El décimo tercer mes se paga en tres partidas: el 15 de abril, el 15 de agosto y el 15 de diciembre. Cada partida corresponde a la doceava parte de los salarios devengados en el período de cuatro meses anterior.'),
      h('Un ejemplo sencillo'),
      p('Si una persona gana B/. 1,200 al mes, en cuatro meses devenga B/. 4,800; la partida es la doceava parte: B/. 400. En el año, las tres partidas suman el equivalente a un mes de salario.'),
      p('En la portada del sitio encontrarás una calculadora para estimar el monto bruto de cada partida.'),
      closing,
    ),
  },
  {
    slug: 'oficial-de-cumplimiento',
    title: 'Compliance: por qué tu empresa necesita un programa de cumplimiento',
    excerpt: 'Más que una exigencia legal, un buen programa de cumplimiento protege la reputación y la continuidad del negocio.',
    category: 'articulos',
    publishedAt: '2026-10-08T14:00:00.000Z',
    service: 'compliance',
    content: doc(
      p('Un programa de cumplimiento ordena cómo la empresa conoce a sus clientes y proveedores, identifica riesgos y reacciona ante señales de alerta. Para los sujetos obligados, la Ley 23 de 2015 exige políticas y controles específicos.'),
      h('Elementos de un buen programa'),
      ul(['Políticas y manual de cumplimiento aprobados.', 'Debida diligencia de clientes y proveedores.', 'Matriz de riesgos y controles.', 'Capacitación periódica del personal.']),
      closing,
    ),
  },
  {
    slug: 'kickoff-semestral',
    title: 'Kickoff semestral: nuevas leyes, objetivos y equipo',
    excerpt: 'Todo el equipo se reunió para analizar los cambios regulatorios del semestre y alinear los objetivos de la firma.',
    category: 'actividades',
    publishedAt: '2026-07-18T14:00:00.000Z',
    content: doc(
      p('Cada semestre realizamos un encuentro con todo el equipo para analizar nuevas leyes, cambios regulatorios y casos de interés para nuestra práctica profesional.'),
      p('También compartimos los objetivos estratégicos de la firma y celebramos los logros del período. Espacios como este fortalecen nuestra cultura y nos permiten seguir brindando un servicio de excelencia.'),
    ),
  },
  {
    slug: 'capacitacion-compliance',
    title: 'Capacitación interna: prevención del blanqueo de capitales',
    excerpt: 'Una jornada práctica para actualizar al equipo en debida diligencia y señales de alerta.',
    category: 'actividades',
    publishedAt: '2026-09-12T14:00:00.000Z',
    content: doc(
      p('El área de compliance organizó una jornada de capacitación para todo el equipo, con casos prácticos de debida diligencia y señales de alerta.'),
      p('La formación continua es parte de nuestra cultura: nos permite acompañar mejor a nuestros clientes frente a un entorno regulatorio que cambia constantemente.'),
    ),
  },
  {
    slug: 'integracion-fin-de-ano',
    title: 'Día de integración: celebramos el trabajo en equipo',
    excerpt: 'Una tarde para compartir fuera de la oficina y reconocer el esfuerzo de cada área.',
    category: 'actividades',
    publishedAt: '2026-10-25T14:00:00.000Z',
    content: doc(
      p('Compartimos una tarde de integración para reconocer el esfuerzo de cada área y fortalecer los lazos entre equipos.'),
      p('Creemos que las mejores soluciones nacen de equipos que se conocen, confían entre sí y disfrutan trabajar juntos.'),
    ),
  },
]

/** Proceso de trabajo (bloque "timeline" con pasos numerados). */
export const process = [
  { year: '01', title: 'Diagnóstico', text: 'Entendemos tu operación, tus obligaciones y tus objetivos en una primera reunión.' },
  { year: '02', title: 'Plan de acción', text: 'Definimos prioridades, responsables y un calendario de cumplimiento a la medida.' },
  { year: '03', title: 'Ejecución', text: 'El equipo multidisciplinario implementa las soluciones y se coordina contigo en cada paso.' },
  { year: '04', title: 'Seguimiento', text: 'Revisamos resultados, te alertamos de cambios en la ley y ajustamos el plan.' },
]

/** Trayectoria (bloque "timeline" en Nosotros), a partir de los textos del Excel. */
export const journey = [
  { year: 'Origen', title: 'Nace MSA Consultores', text: 'Con el propósito de ofrecer servicios corporativos de alto nivel, integrando experiencia técnica y visión estratégica.' },
  { year: 'Multidisciplina', title: 'Una firma integral', text: 'Se suman las áreas fiscal, financiera, legal, compliance y capital humano para acompañar al cliente de punta a punta.' },
  { year: 'Región', title: 'Unidad Azuero', text: 'Atención y consultoría estratégica para las empresas de la región de Azuero.' },
  { year: 'Mundo', title: 'Consultoría internacional', text: 'Relaciones comerciales y consultorías en Brasil, Europa y otros mercados.' },
  { year: 'Próximo', title: 'David, Chiriquí', text: 'Seguimos creciendo para acompañar de cerca a los clientes del interior del país.' },
]

/** Sectores (bloque "features"). Por confirmar con MSA. */
export const industries = [
  { icon: 'globe', title: 'Comercio y distribución', text: 'Importadores, distribuidores y comercios con operación local y regional.' },
  { icon: 'building', title: 'Construcción e inmobiliario', text: 'Constructoras, desarrolladores y proveedores de la industria.' },
  { icon: 'finance', title: 'Logística y transporte', text: 'Empresas de movilidad, flotas y servicios logísticos.' },
  { icon: 'talent', title: 'Turismo y servicios', text: 'Hoteles, restaurantes y empresas de servicios con equipos numerosos.' },
  { icon: 'shield', title: 'Agroindustria', text: 'Productores y agroindustrias, con atención cercana desde Azuero.' },
  { icon: 'legal', title: 'Servicios profesionales', text: 'Firmas y profesionales independientes que buscan orden y crecimiento.' },
] as const

export const homeFaq = [
  {
    question: '¿Cómo agendo una consultoría?',
    answer:
      'Elige el área según tu necesidad —Fiscal, Recursos Humanos, Legal, Finanzas o Presidencia— y reserva el día y la hora. También puedes escribirnos por WhatsApp.',
  },
  {
    question: '¿Atienden empresas fuera de la Ciudad de Panamá?',
    answer: 'Sí. Contamos con la Unidad Azuero, atención virtual para todo el país y, próximamente, presencia en David, Chiriquí.',
  },
  {
    question: '¿Trabajan con empresas internacionales?',
    answer: 'Sí. Hemos desarrollado relaciones comerciales y consultorías en Brasil, Europa y otros mercados internacionales.',
  },
  {
    question: '¿Puedo contratar un solo servicio?',
    answer: 'Sí. Puedes empezar con el área que necesitas hoy y sumar otras a medida que tu empresa crece.',
  },
]
