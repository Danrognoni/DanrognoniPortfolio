export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'code';
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  shortName: string;
  category: string;
  scope: string;
  deckSummary: string;
  context: string;
  problem: string;
  decisions: string[];
  metrics: ProjectMetric[];
  stack: string[];
  links: ProjectLink[];
}

export interface StudioDemo {
  id: string;
  name: string;
  sector: string;
  description: string;
  href: string;
}

export interface ExperienceTrack {
  title: string;
  summary: string;
  highlights: string[];
}

export interface CapabilityDomain {
  domain: string;
  focus: string;
  technologies: string[];
}

export const PROFILE = {
  name: 'Dante Rognoni',
  firstName: 'Dante',
  lastName: 'Rognoni',
  role: 'Ingeniero de software full-stack',
  affiliation: 'Co-Founder en ByCode Software',
  location: 'Mar del Plata, Argentina (UTC-3)',
  availability: 'Remoto LATAM / Internacional · Híbrido',
  headlineSummary:
    'Diseño, construyo y opero sistemas SaaS multi-tenant en producción y plataformas web a medida: desde API Gateways en Go y PostgreSQL con Row-Level Security hasta interfaces rápidas en Angular, Astro y pipelines de IA local.',
  metaTitle: 'Dante Rognoni — Ingeniero de software full-stack',
  metaDescription:
    'Portfolio de Dante Rognoni, Full-Stack Software Engineer y Co-Founder de ByCode Software. Productos SaaS en producción (DoctorChart, TurnosMédicos, Pointly), Julieta Photography, Go, PostgreSQL RLS, Angular, Astro e IA local.',
  email: 'danrognoni@outlook.es',
  cvHref: 'CV_Dante_Rognoni_FullStack.pdf',
  cvLabel: 'Descargar CV (PDF)',
  links: {
    linkedin: 'https://www.linkedin.com/in/danrognoni',
    github: 'https://github.com/Danrognoni',
    bycode: 'https://bycode.com.ar',
    bycodeStudio: 'https://studio.bycode.com.ar',
  },
} as const;

export const PROJECTS: readonly ProjectCaseStudy[] = [
  {
    id: 'doctorchart',
    name: 'DoctorChart & TurnosMédicos',
    shortName: 'DoctorChart',
    category: 'SaaS EHR multi-especialidad y portal público de turnos',
    scope: 'Producto en producción · ByCode Software',
    deckSummary: 'PostgreSQL RLS · 55 tablas · Curvas pediátricas OMS',
    context:
      'Plataforma de historias clínicas electrónicas multi-especialidad conectada a un portal público independiente de reserva de turnos online sin cuentas ni contraseñas obligatorias.',
    problem:
      'Aislar datos clínicos entre consultorios, especialidades y secretaría directamente en el motor de base de datos, sin comprometer la velocidad de consulta ni la exportación de documentos clínicos.',
    decisions: [
      'Aislamiento multi-tenant y por especialidad a nivel de motor mediante PostgreSQL Row-Level Security (RLS) sobre 55 tablas, 70 claves foráneas y roles de ejecución restringidos.',
      'Backend en Go 1.27 (net/http y pgxpool) con bloqueo optimista, estudios médicos privados en Cloudflare R2/S3 y generación de PDFs clínicos UTF-8.',
      'Visualización de 20 curvas pediátricas LMS de la OMS en SVG con D3.js dentro del espacio clínico construido en Angular 22 (Signals y Signal Forms).',
      'Portal público TurnosMédicos desacoplado en Astro 7 + Preact sobre Cloudflare Workers para búsqueda por especialidad, ubicación y teleconsulta.',
    ],
    metrics: [
      { value: '55 tablas · 70 FKs', label: 'Aislamiento PostgreSQL RLS' },
      { value: '20 curvas OMS', label: 'Gráficos LMS en SVG con D3.js' },
      { value: 'Cloudflare R2', label: 'Estudios privados y PDFs UTF-8' },
      { value: 'Angular 22 + Astro 7', label: 'EHR clínico y portal SSR' },
    ],
    stack: [
      'Go 1.27',
      'PostgreSQL RLS',
      'Angular 22',
      'Astro 7 + Preact',
      'D3.js',
      'Cloudflare R2 & Workers',
    ],
    links: [
      {
        label: 'Visitar DoctorChart',
        href: 'https://doctorchart.bycode.com.ar',
        kind: 'live',
      },
      {
        label: 'Visitar TurnosMédicos',
        href: 'https://turnosmedicos.bycode.com.ar',
        kind: 'live',
      },
    ],
  },
  {
    id: 'pointly',
    name: 'Pointly',
    shortName: 'Pointly',
    category: 'SaaS de fidelización y billetera digital QR',
    scope: 'Producto en producción · ByCode Software',
    deckSummary: 'Ledger append-only · Idempotencia atómica · Billetera móvil',
    context:
      'Sistema de puntos, catálogo de premios, promociones y billetera digital QR para comercios físicos, pensado para que el cliente consulte y canjee desde su celular sin instalar apps.',
    problem:
      'Impedir acreditaciones duplicadas ante reintentos de red en mostrador, mantener trazabilidad financiera auditable y sincronizar cuotas comerciales sin perder notificaciones críticas.',
    decisions: [
      'Ledger financiero append-only en PostgreSQL (pgx/v5) sobre Go 1.27 para registrar cada movimiento de puntos y canje con trazabilidad completa.',
      'Claves de idempotencia atómica (Idempotency-Key) en operaciones de acreditación y canje para evitar duplicaciones bajo concurrencia o reintentos.',
      'Outbox transaccional de emails con reintentos controlados y sincronización en tiempo real de cuotas mediante webhooks de facturación.',
      'UX mobile-first en Angular 22 con flujos ruteados sin modales, lectura QR, temas claro/oscuro y landing en Astro 7 desplegada en Cloudflare Workers.',
    ],
    metrics: [
      { value: 'Append-only', label: 'Ledger financiero en PostgreSQL' },
      { value: 'Idempotency-Key', label: 'Protección atómica anti-duplicados' },
      { value: 'Outbox + Webhooks', label: 'Emails y cuotas transaccionales' },
      { value: 'Sin modales', label: 'Flujos mobile-first en Angular 22' },
    ],
    stack: [
      'Go 1.27',
      'PostgreSQL (pgx/v5)',
      'Angular 22',
      'Astro 7',
      'Webhooks',
      'Cloudflare Workers',
    ],
    links: [
      {
        label: 'Visitar Pointly',
        href: 'https://pointly.bycode.com.ar',
        kind: 'live',
      },
    ],
  },
  {
    id: 'julieta-photography',
    name: 'Julieta Photography',
    shortName: 'Julieta',
    category: 'Portfolio editorial de fotografía fine-art y CMS in-situ',
    scope: 'Sitio en vivo y código abierto · Angular SSR + Spring Boot',
    deckSummary: 'Angular 22 SSR · Cloudinary CDN · Spring Security 6 JWT',
    context:
      'Portfolio fotográfico editorial y tienda de obras físicas con dirección visual inmersiva, entregas de alta resolución y edición de contenido en vivo directamente desde la plataforma.',
    problem:
      'Equilibrar fotografía de gran formato y ritmo editorial fluido con tiempos rápidos de carga, seguridad administrativa y edición in-situ sin depender de despliegues técnicos.',
    decisions: [
      'Frontend en Angular 22 SSR, TypeScript y Tailwind CSS v4 con coreografía visual (GSAP y Lenis), optimización responsiva vía CDN en Cloudinary y despliegue en Vercel.',
      'Backend REST en Java 17 y Spring Boot 3.3 protegido con Spring Security 6 (JWT + BCrypt) y persistencia en Spring Data JPA sobre SQLite.',
      'Procesamiento automático de miniaturas con Thumbnailator, caché en memoria con Caffeine Cache e integración de pagos con Mercado Pago.',
    ],
    metrics: [
      { value: 'Angular 22 SSR', label: 'Renderizado y entrega Cloudinary' },
      { value: 'Spring Boot 3.3', label: 'API Java 17 + Spring Security 6' },
      { value: 'CMS In-Situ', label: 'Edición autenticada con JWT + BCrypt' },
      { value: 'Thumbnailator', label: 'Miniaturas y caché con Caffeine' },
    ],
    stack: [
      'Angular 22 SSR',
      'Java 17',
      'Spring Boot 3.3',
      'Spring Security 6',
      'SQLite',
      'Cloudinary',
      'Mercado Pago',
    ],
    links: [
      {
        label: 'Visitar sitio en vivo',
        href: 'https://juli-fotografia-front-oafx.vercel.app/',
        kind: 'live',
      },
      {
        label: 'Código Frontend',
        href: 'https://github.com/Danrognoni/JuliFotografia-FRONT',
        kind: 'code',
      },
      {
        label: 'Código Backend',
        href: 'https://github.com/Danrognoni/JulietPhotography-Back',
        kind: 'code',
      },
    ],
  },
] as const;

export const STUDIO_DEMOS: readonly StudioDemo[] = [
  {
    id: 'albor',
    name: 'Clínica Albor',
    sector: 'Demo interactiva · Salud y consultorios',
    description:
      'Lectura clínica serena, especialidades y solicitud guiada de turnos sin fricción.',
    href: 'https://studio.bycode.com.ar/demos/salud',
  },
  {
    id: 'surco',
    name: 'Estudio Surco',
    sector: 'Demo interactiva · Servicios profesionales',
    description:
      'Composición editorial en carbón y caliza con fichas de proyectos explorables.',
    href: 'https://studio.bycode.com.ar/demos/profesional',
  },
  {
    id: 'bruma',
    name: 'Tostadero Bruma',
    sector: 'Demo interactiva · Gastronomía y catálogo',
    description:
      'Carta filtrable sin recarga, precios tabulares y consulta directa por producto.',
    href: 'https://studio.bycode.com.ar/demos/gastronomia',
  },
] as const;

export const STUDIO_DEMOS_NOTE =
  'Nota: Clínica Albor, Estudio Surco y Tostadero Bruma son demostraciones interactivas diseñadas por ByCode Studio para mostrar capacidades reales de desarrollo.';

export const EXPERIENCE = {
  company: 'ByCode Software & ByCode Studio',
  role: 'Co-Founder & Full-Stack Software Engineer',
  period: 'Mar 2026 — Actualidad',
  location: 'Mar del Plata, Argentina (Remoto)',
  teamContext:
    'Equipo de dos ingenieros a cargo del diseño, desarrollo y operación end-to-end de productos SaaS multi-tenant propios (DoctorChart y Pointly) y sistemas web a medida bajo ByCode Studio.',
  tracks: [
    {
      title: 'Arquitectura de plataforma y microservicios',
      summary:
        'Unificación de seguridad, pagos, almacenamiento e IA en una capa compartida para todos los productos del estudio.',
      highlights: [
        'API Gateway unificado en Go 1.27 con autenticación JWT/JWKS y control de abuso / rate limiting.',
        'Almacenamiento de objetos en Cloudflare R2, módulo de IA con Google Gemini y servicio centralizado de billing con Mercado Pago.',
        'Microservicio dedicado en Go para procesamiento de imágenes y despacho de emails transaccionales.',
      ],
    },
    {
      title: 'Infraestructura, Edge y calidad automatizada',
      summary:
        'Operación reproducible de múltiples servicios y bases de datos con despliegues rápidos en el borde.',
      highlights: [
        'Orquestación multi-servicio y multi-base de datos con Docker Compose sobre Linux VPS.',
        'Despliegue de sitios estáticos y portales SSR en Cloudflare Workers.',
        'Cobertura de pruebas automatizadas con Vitest y flujos E2E con Playwright.',
      ],
    },
    {
      title: 'Pipeline editorial con IA local (ByCode Reels & Posts)',
      summary:
        'Estudio automatizado para producir piezas técnicas audiovisuales y carruseles con verificación documental.',
      highlights: [
        'Guionado y verificación asistidos con modelos locales mediante Ollama (Qwen local).',
        'Orquestación en Go y Python integrada con Remotion (React), FFmpeg y Playwright para renderizado automático de Reels MP4 y carruseles.',
      ],
    },
  ] satisfies readonly ExperienceTrack[],
} as const;

export const CAPABILITIES: readonly CapabilityDomain[] = [
  {
    domain: 'Backend, APIs y seguridad',
    focus: 'Microservicios de alta concurrencia, gateways, autenticación y pagos.',
    technologies: [
      'Go (net/http, pgx)',
      'Java 17 & Spring Boot 3',
      'Spring Security 6',
      'Node.js & Express 5',
      'Prisma ORM',
      'JWT / JWKS',
      'Mercado Pago',
    ],
  },
  {
    domain: 'Frontend, SSR y visualización',
    focus: 'Arquitectura de interfaces accesibles, estado tipado y gráficos técnicos.',
    technologies: [
      'TypeScript',
      'Angular 22 (Signals, SSR)',
      'Next.js 16 & React 19',
      'Astro 7 & Preact',
      'Tailwind CSS v4',
      'Angular Material',
      'D3.js',
      'GSAP · Lenis · Remotion',
    ],
  },
  {
    domain: 'Datos y almacenamiento',
    focus: 'Aislamiento multi-tenant en motor SQL, ledgers y almacenamiento privado.',
    technologies: [
      'PostgreSQL (RLS)',
      'Supabase',
      'MySQL & MariaDB',
      'MongoDB',
      'SQLite',
      'Cloudflare R2',
      'Cloudinary',
    ],
  },
  {
    domain: 'Infraestructura, Edge y QA',
    focus: 'Contenerización en VPS, despliegues edge y pruebas de regresión.',
    technologies: [
      'Docker & Docker Compose',
      'Linux VPS',
      'Cloudflare Workers',
      'Vercel',
      'Git',
      'Vitest',
      'Playwright',
    ],
  },
  {
    domain: 'IA aplicada y automatización',
    focus: 'LLMs locales y en la nube integrados en pipelines productivos.',
    technologies: [
      'Ollama (Qwen local)',
      'Google Gemini API',
      'Python',
      'FFmpeg',
      'Pipelines editoriales',
      'C',
    ],
  },
] as const;

export const EDUCATION = {
  degree: 'Tecnicatura Universitaria en Programación',
  institution: 'Universidad Tecnológica Nacional (UTN) — Mar del Plata',
  period: 'Feb 2024 — Feb 2026',
  gpa: 'Promedio: 8,32 / 10',
} as const;

export const LANGUAGES = [
  { language: 'Español', level: 'Nativo' },
  { language: 'Inglés', level: 'Profesional completo (lectura y comunicación técnica)' },
  { language: 'Italiano', level: 'Básico' },
] as const;
