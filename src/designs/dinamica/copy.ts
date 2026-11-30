// Textos fijos de la propuesta D · Dinámica (es / en / pt / it). El contenido del panel ya llega traducido.
import type { Locale } from '@/i18n/config'

type NeedCopy = { label: string; title: string; text: string }

const es = {
  live: 'En vivo',
  nextDeadline: 'Próximo vencimiento',
  pillarsTitle: 'Lo que resolvemos',
  needs: {
    title: '¿Qué necesita *tu empresa*?',
    intro: 'Elige tu etapa y te decimos qué áreas te acompañan y con quién agendar.',
    diagnosis: 'Tu diagnóstico',
    recommended: 'Servicios recomendados',
    nextStep: 'Siguiente paso',
    nextStepText: 'Agenda con el área indicada',
    book: 'Agendar consultoría',
    items: {
      crear: {
        label: 'Estoy creando mi empresa',
        title: 'Arranca en regla desde el primer día.',
        text: 'Constitución de la sociedad, registro ante la DGI y la CSS, y una contabilidad ordenada desde el inicio para crecer sin sorpresas.',
      },
      dgi: {
        label: 'Quiero estar al día con la DGI',
        title: 'Cumple a tiempo y trabaja tranquilo.',
        text: 'Declaraciones, ITBMS, Informe 03 y planilla SIPE presentados en fecha, con una estrategia fiscal que reduce riesgos y multas.',
      },
      crecer: {
        label: 'Mi empresa está creciendo',
        title: 'Crece con estructura y números claros.',
        text: 'Proyecciones financieras, control interno y auditoría para tomar decisiones con información confiable.',
      },
      equipo: {
        label: 'Necesito ordenar mi equipo',
        title: 'Tu talento, en orden y en cumplimiento.',
        text: 'Reclutamiento, gestión laboral y cultura organizacional alineados con el Código de Trabajo y la CSS.',
      },
    } as Record<string, NeedCopy>,
  },
  highlights: {
    title: 'Todo lo que tu empresa necesita, *en un solo lugar*',
    yearsLead: 'Acompañando empresas desde hace',
    years: 'años',
    areasTitle: 'Áreas especializadas',
    areasText: 'Fiscal, auditoría, RRHH, legal, compliance, activos y finanzas.',
    upToDate: 'Tu empresa, al día',
    rows: ['Declaración de renta', 'ITBMS mensual', 'Planilla SIPE'],
    ok: 'Al día',
    regional: 'Presencia regional',
    regions: ['Panamá', 'Azuero', 'Brasil', 'Europa'],
  },
  services: { seeAll: 'Ver todos los servicios', areas: 'áreas' },
  timeline: { step: 'Paso', next: 'Próximo' },
  departments: { online: 'Agenda en línea', steps: ['Elige el área', 'Día y hora', 'Confirmación'], bookTitle: 'Agenda con *el área indicada*', writeTitle: 'Escribe directo *al área*' },
  tools: {
    office: 'Oficina en Panamá',
    installments: 'Partidas',
    rate: 'Tarifa',
    contactFiscal: 'Hablar con el área fiscal',
  },
  team: { years: 'años acompañando empresas', meet: 'Conoce al equipo', groups: 'Áreas del equipo', people: 'Personas', soon: 'Perfiles en preparación', more: 'Más áreas del equipo' },
  testimonials: { prev: 'Testimonio anterior', next: 'Siguiente testimonio', client: 'Cliente', pause: 'Pausar', play: 'Reanudar' },
  posts: { featured: 'Destacado', read: 'Leer artículo', related: 'Sigue leyendo', questions: '¿Tienes dudas sobre este tema?', questionsText: 'Escríbenos y te orientamos con tu caso.', ask: 'Consultar por WhatsApp', count: 'publicaciones' },
  faq: { more: '¿Tienes otra pregunta?', moreText: 'Escríbenos y te respondemos en menos de un día hábil.' },
  service: { about: 'Sobre el servicio', sheet: 'Ficha del servicio', points: 'puntos clave', book: 'Reserva tu cita', bookText: 'Conecta con el área especializada según las necesidades de tu empresa.' },
  contact: { channels: 'Canales', status: 'Estado de la oficina' },
  footer: { talk: '¿Hablamos?', write: 'Escríbenos', call: 'Llámanos', top: 'Volver arriba' },
}

export type DinamicaCopy = typeof es

const en: DinamicaCopy = {
  live: 'Live',
  nextDeadline: 'Next deadline',
  pillarsTitle: 'What we solve',
  needs: {
    title: 'What does *your company* need?',
    intro: 'Pick your stage and we will tell you which areas support you and who to book with.',
    diagnosis: 'Your diagnosis',
    recommended: 'Recommended services',
    nextStep: 'Next step',
    nextStepText: 'Book with the right team',
    book: 'Book a consultation',
    items: {
      crear: {
        label: 'I am starting my company',
        title: 'Start compliant from day one.',
        text: 'Company incorporation, registration with the DGI and the CSS, and orderly bookkeeping from the start so you can grow without surprises.',
      },
      dgi: {
        label: 'I want to be up to date with the DGI',
        title: 'File on time and work with peace of mind.',
        text: 'Tax returns, ITBMS, Form 03 and SIPE payroll filed on time, with a tax strategy that reduces risks and penalties.',
      },
      crecer: {
        label: 'My company is growing',
        title: 'Grow with structure and clear numbers.',
        text: 'Financial projections, internal control and auditing to make decisions with reliable information.',
      },
      equipo: {
        label: 'I need to organize my team',
        title: 'Your talent, organized and compliant.',
        text: 'Recruitment, labor management and organizational culture aligned with the Labor Code and the CSS.',
      },
    },
  },
  highlights: {
    title: 'Everything your company needs, *in one place*',
    yearsLead: 'Supporting companies for',
    years: 'years',
    areasTitle: 'Specialized areas',
    areasText: 'Tax, audit, HR, legal, compliance, assets and finance.',
    upToDate: 'Your company, up to date',
    rows: ['Income tax return', 'Monthly ITBMS', 'SIPE payroll'],
    ok: 'Up to date',
    regional: 'Regional presence',
    regions: ['Panama', 'Azuero', 'Brazil', 'Europe'],
  },
  services: { seeAll: 'See all services', areas: 'areas' },
  timeline: { step: 'Step', next: 'Next' },
  departments: { online: 'Online booking', steps: ['Choose the area', 'Day and time', 'Confirmation'], bookTitle: 'Book with *the right team*', writeTitle: 'Write *straight to the team*' },
  tools: {
    office: 'Panama office',
    installments: 'Installments',
    rate: 'Rate',
    contactFiscal: 'Talk to the tax team',
  },
  team: { years: 'years supporting companies', meet: 'Meet the team', groups: 'Team areas', people: 'People', soon: 'Profiles coming soon', more: 'More team areas' },
  testimonials: { prev: 'Previous testimonial', next: 'Next testimonial', client: 'Client', pause: 'Pause', play: 'Resume' },
  posts: { featured: 'Featured', read: 'Read article', related: 'Keep reading', questions: 'Questions about this topic?', questionsText: 'Write to us and we will guide you with your case.', ask: 'Ask on WhatsApp', count: 'posts' },
  faq: { more: 'Another question?', moreText: 'Write to us and we will reply within one business day.' },
  service: { about: 'About the service', sheet: 'Service sheet', points: 'key points', book: 'Book your appointment', bookText: 'Connect with the specialized team for your company’s needs.' },
  contact: { channels: 'Channels', status: 'Office status' },
  footer: { talk: 'Let’s talk', write: 'Write to us', call: 'Call us', top: 'Back to top' },
}

const pt: DinamicaCopy = {
  live: 'Ao vivo',
  nextDeadline: 'Próximo vencimento',
  pillarsTitle: 'O que resolvemos',
  needs: {
    title: 'Do que *sua empresa* precisa?',
    intro: 'Escolha sua etapa e mostramos quais áreas acompanham você e com quem agendar.',
    diagnosis: 'Seu diagnóstico',
    recommended: 'Serviços recomendados',
    nextStep: 'Próximo passo',
    nextStepText: 'Agende com a área indicada',
    book: 'Agendar consultoria',
    items: {
      crear: {
        label: 'Estou abrindo minha empresa',
        title: 'Comece em dia desde o primeiro dia.',
        text: 'Constituição da sociedade, registro na DGI e na CSS e uma contabilidade organizada desde o início para crescer sem surpresas.',
      },
      dgi: {
        label: 'Quero estar em dia com a DGI',
        title: 'Cumpra os prazos e trabalhe tranquilo.',
        text: 'Declarações, ITBMS, Informe 03 e folha SIPE entregues no prazo, com uma estratégia fiscal que reduz riscos e multas.',
      },
      crecer: {
        label: 'Minha empresa está crescendo',
        title: 'Cresça com estrutura e números claros.',
        text: 'Projeções financeiras, controle interno e auditoria para decidir com informação confiável.',
      },
      equipo: {
        label: 'Preciso organizar minha equipe',
        title: 'Seu talento, organizado e em conformidade.',
        text: 'Recrutamento, gestão trabalhista e cultura organizacional alinhados ao Código do Trabalho e à CSS.',
      },
    },
  },
  highlights: {
    title: 'Tudo o que sua empresa precisa, *em um só lugar*',
    yearsLead: 'Acompanhando empresas há',
    years: 'anos',
    areasTitle: 'Áreas especializadas',
    areasText: 'Fiscal, auditoria, RH, jurídico, compliance, ativos e finanças.',
    upToDate: 'Sua empresa, em dia',
    rows: ['Declaração de renda', 'ITBMS mensal', 'Folha SIPE'],
    ok: 'Em dia',
    regional: 'Presença regional',
    regions: ['Panamá', 'Azuero', 'Brasil', 'Europa'],
  },
  services: { seeAll: 'Ver todos os serviços', areas: 'áreas' },
  timeline: { step: 'Passo', next: 'Próximo' },
  departments: { online: 'Agenda online', steps: ['Escolha a área', 'Dia e hora', 'Confirmação'], bookTitle: 'Agende com *a área indicada*', writeTitle: 'Escreva direto *para a área*' },
  tools: {
    office: 'Escritório no Panamá',
    installments: 'Parcelas',
    rate: 'Alíquota',
    contactFiscal: 'Falar com a área fiscal',
  },
  team: { years: 'anos acompanhando empresas', meet: 'Conheça a equipe', groups: 'Áreas da equipe', people: 'Pessoas', soon: 'Perfis em preparação', more: 'Mais áreas da equipe' },
  testimonials: { prev: 'Depoimento anterior', next: 'Próximo depoimento', client: 'Cliente', pause: 'Pausar', play: 'Retomar' },
  posts: { featured: 'Destaque', read: 'Ler artigo', related: 'Continue lendo', questions: 'Dúvidas sobre este tema?', questionsText: 'Escreva para nós e orientamos você no seu caso.', ask: 'Perguntar pelo WhatsApp', count: 'publicações' },
  faq: { more: 'Outra pergunta?', moreText: 'Escreva para nós e respondemos em menos de um dia útil.' },
  service: { about: 'Sobre o serviço', sheet: 'Ficha do serviço', points: 'pontos-chave', book: 'Reserve seu horário', bookText: 'Conecte-se com a área especializada conforme as necessidades da sua empresa.' },
  contact: { channels: 'Canais', status: 'Status do escritório' },
  footer: { talk: 'Vamos conversar?', write: 'Escreva para nós', call: 'Ligue para nós', top: 'Voltar ao topo' },
}

const it: DinamicaCopy = {
  live: 'In tempo reale',
  nextDeadline: 'Prossima scadenza',
  pillarsTitle: 'Cosa risolviamo',
  needs: {
    title: 'Di cosa ha bisogno *la tua azienda*?',
    intro: 'Scegli la tua fase: ti indichiamo le aree che ti accompagnano e con chi prenotare.',
    diagnosis: 'La tua diagnosi',
    recommended: 'Servizi consigliati',
    nextStep: 'Prossimo passo',
    nextStepText: 'Prenota con l’area indicata',
    book: 'Prenota una consulenza',
    items: {
      crear: {
        label: 'Sto creando la mia azienda',
        title: 'Parti in regola dal primo giorno.',
        text: 'Costituzione della società, registrazione presso la DGI e la CSS e una contabilità ordinata fin dall’inizio per crescere senza sorprese.',
      },
      dgi: {
        label: 'Voglio essere in regola con la DGI',
        title: 'Rispetta le scadenze e lavora sereno.',
        text: 'Dichiarazioni, ITBMS, Informe 03 e libro paga SIPE presentati in tempo, con una strategia fiscale che riduce rischi e sanzioni.',
      },
      crecer: {
        label: 'La mia azienda sta crescendo',
        title: 'Cresci con struttura e numeri chiari.',
        text: 'Proiezioni finanziarie, controllo interno e revisione per decidere con informazioni affidabili.',
      },
      equipo: {
        label: 'Devo organizzare il mio team',
        title: 'Il tuo talento, in ordine e conforme.',
        text: 'Selezione, gestione del lavoro e cultura organizzativa in linea con il Codice del Lavoro e la CSS.',
      },
    },
  },
  highlights: {
    title: 'Tutto ciò di cui la tua azienda ha bisogno, *in un unico posto*',
    yearsLead: 'Accompagniamo le aziende da',
    years: 'anni',
    areasTitle: 'Aree specializzate',
    areasText: 'Fiscale, revisione, HR, legale, compliance, beni e finanza.',
    upToDate: 'La tua azienda, in regola',
    rows: ['Dichiarazione dei redditi', 'ITBMS mensile', 'Libro paga SIPE'],
    ok: 'In regola',
    regional: 'Presenza regionale',
    regions: ['Panamá', 'Azuero', 'Brasile', 'Europa'],
  },
  services: { seeAll: 'Vedi tutti i servizi', areas: 'aree' },
  timeline: { step: 'Fase', next: 'Prossimo' },
  departments: { online: 'Prenotazione online', steps: ['Scegli l’area', 'Giorno e ora', 'Conferma'], bookTitle: 'Prenota con *l’area giusta*', writeTitle: 'Scrivi *direttamente all’area*' },
  tools: {
    office: 'Ufficio a Panamá',
    installments: 'Rate',
    rate: 'Aliquota',
    contactFiscal: 'Parla con l’area fiscale',
  },
  team: { years: 'anni al fianco delle aziende', meet: 'Conosci il team', groups: 'Aree del team', people: 'Persone', soon: 'Profili in preparazione', more: 'Altre aree del team' },
  testimonials: { prev: 'Testimonianza precedente', next: 'Testimonianza successiva', client: 'Cliente', pause: 'Pausa', play: 'Riprendi' },
  posts: { featured: 'In evidenza', read: 'Leggi l’articolo', related: 'Continua a leggere', questions: 'Domande su questo tema?', questionsText: 'Scrivici e ti orientiamo sul tuo caso.', ask: 'Chiedi su WhatsApp', count: 'articoli' },
  faq: { more: 'Un’altra domanda?', moreText: 'Scrivici e ti rispondiamo entro un giorno lavorativo.' },
  service: { about: 'Il servizio', sheet: 'Scheda del servizio', points: 'punti chiave', book: 'Prenota il tuo appuntamento', bookText: 'Mettiti in contatto con l’area specializzata secondo le esigenze della tua azienda.' },
  contact: { channels: 'Canali', status: 'Stato dell’ufficio' },
  footer: { talk: 'Parliamo?', write: 'Scrivici', call: 'Chiamaci', top: 'Torna su' },
}

const all: Record<Locale, DinamicaCopy> = { es, en, pt, it }

export const copyFor = (locale: Locale): DinamicaCopy => all[locale] ?? es
