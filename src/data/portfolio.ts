export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'code';
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  category: string;
  scope: string;
  indexSummary: string;
  context: string;
  problem: string;
  decisions: string[];
  differentiation: string[];
  stack: string[];
  links: ProjectLink[];
  availabilityNote?: string;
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
  role: 'Ingeniero de software full-stack',
  affiliation: 'Co-Founder en ByCode Software',
  location: 'Mar del Plata, Argentina (UTC-3)',
  availability: 'Remoto LATAM / Internacional · Híbrido local',
  headlineSummary:
    'Diseño, construyo y opero productos SaaS multi-tenant en producción y plataformas web a medida: desde API Gateways en Go y bases PostgreSQL con Row-Level Security hasta frontends modernos y pipelines de IA local.',
  metaTitle: 'Dante Rognoni — Ingeniero de software full-stack',
  metaDescription:
    'Portfolio de Dante Rognoni, Full-Stack Software Engineer y Co-Founder de ByCode Software. Sistemas SaaS en producción (DoctorChart, Pointly), Go, PostgreSQL RLS, Angular, Next.js, Astro y pipelines de IA local.',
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
    category: 'SaaS EHR multi-especialidad y portal público de turnos',
    scope: 'Producto en producción · ByCode Software',
    indexSummary: 'PostgreSQL RLS (55 tablas) · Go 1.27 · D3.js OMS',
    context:
      'Plataforma clínica para gestión de historias clínicas electrónicas por especialidad conectada a un portal público independiente de reserva de turnos online sin cuentas obligatorias.',
    problem:
      'Garantizar aislamiento estricto entre consultorios, especialidades y roles de secretaría sin delegar la seguridad únicamente a filtros de aplicación, manteniendo agilidad en consulta y exportación documental.',
    decisions: [
      'Aislamiento multi-tenant y por especialidad a nivel de motor mediante PostgreSQL Row-Level Security (RLS) sobre 55 tablas, 70 claves foráneas y roles de ejecución restringidos.',
      'Backend en Go 1.27 (net/http y pgxpool) con bloqueo optimista, almacenamiento privado de estudios en Cloudflare R2/S3 y generación de PDFs clínicos UTF-8.',
      'Visualización de 20 curvas pediátricas LMS de la OMS en SVG con D3.js dentro de una aplicación clínica en Angular 22 (Signals y Signal Forms).',
      'Portal público TurnosMédicos desacoplado en Astro 7 + Preact desplegado en Cloudflare Workers para reserva ágil y consulta de turnos.',
    ],
    differentiation: [
      '55 tablas y 70 FKs con PostgreSQL RLS',
      '20 curvas pediátricas OMS en SVG (D3.js)',
      'Estudios privados en Cloudflare R2 / S3',
      'Portal público SSR en Astro 7 + Preact',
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
    category: 'SaaS de fidelización y billetera digital QR',
    scope: 'Producto en producción · ByCode Software',
    indexSummary: 'Ledger append-only · Idempotencia atómica · Outbox',
    context:
      'Sistema de puntos, catálogo de premios, motor de promociones y billetera QR pensada para comercios físicos y sus clientes desde el celular sin instalar aplicaciones.',
    problem:
      'Evitar acreditaciones duplicadas ante reintentos de red en mostrador, desincronización de cuotas comerciales o pérdida de notificaciones críticas cuando fallan servicios externos.',
    decisions: [
      'Ledger financiero append-only en PostgreSQL (pgx/v5) sobre Go 1.27 para trazabilidad completa de puntos y canjes.',
      'Claves de idempotencia atómica (Idempotency-Key) en operaciones de acreditación y canje para impedir duplicaciones bajo concurrencia o reintentos.',
      'Outbox transaccional para emails con reintentos controlados y sincronización en tiempo real de cuotas mediante webhooks de facturación.',
      'UX mobile-first en Angular 22 con flujos ruteados sin modales, lectura QR, temas claro/oscuro y sitio público en Astro 7 sobre Cloudflare Workers.',
    ],
    differentiation: [
      'Ledger financiero append-only',
      'Claves de idempotencia atómica',
      'Outbox transaccional con reintentos',
      'UX mobile-first sin modales',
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
    id: 'gouras-music',
    name: "Goura's Music & Fonograma Records",
    category: 'E-commerce de instrumentos y showcase editorial con CMS',
    scope: 'Plataforma a medida · La Guitarrería Variopinta (Buenos Aires)',
    indexSummary: 'Next.js 16 · Express 5 · Prisma · CMS /admin',
    context:
      'Tienda e-commerce, catálogo dinámico de guitarras vintage y modernas, amplificadores, vinilos de Fonograma Records y espacio editorial con entrevistas a músicos.',
    problem:
      'Unificar una presentación editorial con foco visual y un catálogo técnico heterogéneo cuyas especificaciones filtrables varían drásticamente entre instrumentos, pedales y discos.',
    decisions: [
      'Frontend en Next.js 16 (App Router + Turbopack), React 19, TypeScript y Tailwind CSS v4 con coreografía de scroll (GSAP, ScrollTrigger y Lenis), TanStack Query, Zustand y validación con Zod.',
      'API REST en Node.js, Express 5, Prisma ORM y PostgreSQL con autenticación JWT e integración de pagos mediante Mercado Pago.',
      'Panel /admin con plantillas dinámicas de especificaciones filtrables por categoría y carga multi-imagen drag-and-drop.',
    ],
    differentiation: [
      'Plantillas dinámicas de atributos filtrables',
      'Panel /admin con carga multi-imagen',
      'Checkout integrado con Mercado Pago',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'Node.js',
      'Express 5',
      'Prisma ORM',
      'PostgreSQL',
    ],
    links: [],
    availabilityNote:
      'La URL pública de demostración en Vercel devolvió un error de servidor al momento de la verificación; se conserva la documentación técnica verificada del caso.',
  },
  {
    id: 'julieta-photography',
    name: 'Julieta Photography',
    category: 'Portfolio editorial de fotografía y CMS in-situ',
    scope: 'Arquitectura full-stack · Repositorios públicos en GitHub',
    indexSummary: 'Angular 22 SSR · Spring Boot 3.3 · Spring Security 6',
    context:
      'Portfolio fotográfico de alto impacto visual con optimización de entregas fotográficas y edición de contenido en vivo directamente sobre la plataforma.',
    problem:
      'Conservar tiempos rápidos de carga y nitidez visual en galerías pesadas mientras el administrador edita álbumes, textos y cobros sin depender de despliegues técnicos.',
    decisions: [
      'Frontend en Angular 22 SSR, TypeScript y Tailwind CSS v4 con scroll suave (GSAP y Lenis) y entrega optimizada vía CDN en Cloudinary.',
      'Backend REST en Java 17 y Spring Boot 3.3 protegido con Spring Security 6 (JWT + BCrypt) y persistencia en Spring Data JPA sobre SQLite.',
      'Procesamiento automático de miniaturas con Thumbnailator, caché en memoria con Caffeine Cache e integración de Mercado Pago.',
    ],
    differentiation: [
      'Edición de contenido in-situ autenticada',
      'Spring Security 6 con JWT + BCrypt',
      'Pipeline de imágenes con Thumbnailator y Cloudinary',
    ],
    stack: [
      'Angular 22 SSR',
      'Java 17',
      'Spring Boot 3.3',
      'Spring Security 6',
      'SQLite',
      'Cloudinary',
    ],
    links: [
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
