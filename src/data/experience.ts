import { JobExperience } from "./types";

export const EXPERIENCES_DATA: JobExperience[] = [
  {
    id: "aplyca",
    company: "Aplyca",
    role: {
      es: "Líder Técnico / Desarrollador Full Stack Senior",
      en: "Technical Lead / Senior Full Stack Developer",
    },
    period: {
      es: "Julio 2021 - Agosto 2026",
      en: "July 2021 - August 2026",
    },
    location: {
      es: "Remoto / Colombia",
      en: "Remote / Colombia",
    },
    summary: {
      es: "Liderazgo técnico y desarrollo full-stack senior en plataformas de comercio electrónico headless y venta de boletas de cine de alto tráfico.",
      en: "Technical leadership and senior full-stack engineering across headless e-commerce and high-traffic cinema ticketing platforms.",
    },
    projects: [
      {
        id: "aplyca-tech-lead",
        title: {
          es: "Líder Técnico (Ene 2025 - Ago 2026)",
          en: "Technical Lead (Jan 2025 - Aug 2026)",
        },
        subtitle: {
          es: "E-commerce headless para empresa de gases industriales · Equipo de 4 personas",
          en: "Headless e-commerce for industrial gases company · 4-person squad",
        },
        description: {
          es: "Lideré la entrega técnica de una plataforma de comercio electrónico en Next.js sobre Commerce Layer, Contentful, Algolia, Formio y SendGrid, desplegada en Vercel detrás de Cloudflare, con 2 ingenieros reportando semanalmente.",
          en: "Led technical delivery of a Next.js e-commerce platform built on Commerce Layer, Contentful, Algolia, Formio, and SendGrid, deployed on Vercel behind Cloudflare, with 2 engineers reporting weekly.",
        },
        highlights: {
          es: [
            "Desarrollé el flujo de pagos de extremo a extremo (~500 transacciones diarias): integración con pasarela de pagos, webhook de estado final, gestión de pedidos en Commerce Layer e integración con la plataforma de pagos propia del cliente.",
            "Implementé un cron job por hora de conciliación que revisa pedidos en estados no finales en la pasarela y los actualiza cuando alcanzan un estado final.",
            "Reemplacé las lecturas de precios e inventario desde Algolia por consultas en vivo a Commerce Layer combinadas con datos de catálogo de Algolia, reflejando cambios de precio y stock de inmediato.",
            "Optimicé la carga de la página de inicio con ISR, reduciendo llamadas al backend y sirviendo datos de catálogo desde Algolia.",
          ],
          en: [
            "Built the end-to-end payment flow (~500 daily transactions): payment gateway integration, final-status webhook, order management in Commerce Layer, and integration with the client's proprietary payment platform.",
            "Implemented an hourly reconciliation cron job that checks non-final orders against the payment gateway and updates them once settled.",
            "Replaced Algolia price and inventory reads with live Commerce Layer queries combined with Algolia product data so price and stock updates reflect immediately.",
            "Optimized homepage load performance with ISR, fewer backend calls, and catalog data served from Algolia.",
          ],
        },
        technologies: ["Next.js", "Commerce Layer", "Contentful", "Algolia", "Formio", "SendGrid", "Vercel", "Cloudflare"],
      },
      {
        id: "aplyca-fullstack",
        title: {
          es: "Desarrollador Full-Stack Senior (Jul 2021 - Dic 2024)",
          en: "Senior Full-Stack Developer (Jul 2021 - Dec 2024)",
        },
        subtitle: {
          es: "Plataforma de venta de boletas de cine · Ibexa CMS, Symfony Sylius, AWS EC2",
          en: "Cinema ticketing platform · Ibexa CMS, Symfony Sylius, AWS EC2",
        },
        description: {
          es: "Desarrollador back-end en un equipo de 4 personas para una plataforma de venta de boletas de cine desplegada en AWS EC2 con GitLab CI, resolviendo problemas de idempotencia, rendimiento y transacciones.",
          en: "Back-end developer in a 4-person squad for a cinema ticketing platform deployed on AWS EC2 via GitLab CI, resolving post-launch idempotency, performance, and transaction issues.",
        },
        highlights: {
          es: [
            "Implementé una cola de Amazon SQS y validación del ID de pago para que solo la sesión que reporta el estado final actualice el pedido, corrigiendo pedidos pagados que se cancelaban por timeout de sesiones duplicadas.",
            "Escalé la infraestructura tras incidentes de concurrencia en días de estreno, alcanzando entre 5.000 y 10.000 boletas al día y picos de 10.000 usuarios sin caídas.",
            "Construí un cron job que detecta transacciones sin correo de boleta con QR enviado, las reconstruye y reenvía los correos pendientes al alcanzar el límite diario del proveedor.",
          ],
          en: [
            "Implemented an Amazon SQS queue and payment ID validation so only the session reporting the final status updates the order, fixing paid orders canceled by duplicate session timeouts.",
            "Scaled infrastructure after concurrency incidents on blockbuster premiere days, reaching 5,000 to 10,000 tickets per day and 10,000-user spikes with zero downtime.",
            "Built a cron job that finds transactions missing QR ticket emails, reconstructs them, and resends emails left unsent when hitting the mail provider's daily limit.",
          ],
        },
        technologies: ["Ibexa DXP", "Symfony", "PHP", "AWS", "GitLab CI/CD", "PostgreSQL", "MySQL"],
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PHP",
      "Symfony",
      "Ibexa DXP",
      "Commerce Layer",
      "Contentful",
      "Algolia",
      "AWS",
      "Vercel",
      "Cloudflare",
      "GitLab CI/CD",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    id: "blaucast",
    company: "Blaucast",
    role: {
      es: "Desarrollador Web Full Stack",
      en: "Full Stack Web Developer",
    },
    period: {
      es: "Enero 2018 - Mayo 2021",
      en: "January 2018 - May 2021",
    },
    location: "Cali, Colombia",
    summary: {
      es: "Diseño y desarrollo integral de aplicaciones web listas para producción desde cero, aprovisionamiento cloud en AWS y modelado de datos relacionales de alta complejidad.",
      en: "Designed and developed comprehensive, production-ready web applications from scratch using Laravel, Angular, and vanilla JavaScript, managing AWS infrastructure and SQL data pipelines.",
    },
    projects: [
      {
        id: "enterprise-apps",
        title: {
          es: "Desarrollo Full Stack & Gestión de Infraestructura Cloud",
          en: "Full Stack Development & Cloud Infrastructure Management",
        },
        subtitle: {
          es: "Aplicaciones con Laravel, Angular y Servicios AWS",
          en: "Production applications with Laravel, Angular, and AWS Services",
        },
        description: {
          es: "Construcción de soluciones empresariales completas, aseguramiento de alta disponibilidad en AWS y estandarización de flujos de trabajo de ingeniería.",
          en: "Built end-to-end enterprise web applications, guaranteed optimal uptime on AWS, and established team-wide Git and code review methodologies.",
        },
        highlights: {
          es: [
            "Aprovisionamiento y administración de servidores e infraestructura en la nube con Amazon Web Services (EC2, S3, RDS), asegurando estabilidad en cargas operativas críticas.",
            "Diseño, normalización y optimización de bases de datos SQL altamente relacionales para agilizar lógica de negocio densa y flujos transaccionales pesados.",
            "Implementación de estrictas metodologías de control de versiones con Git/GitFlow, estandarizando despliegues y fusiones de código.",
          ],
          en: [
            "Provisioned cloud servers and managed infrastructure within AWS (EC2, S3, RDS), assuring optimum uptime and system stability across operational workloads.",
            "Designed, normalized, and optimized highly relational SQL databases to expedite dense business logic execution and handle heavy data transaction streams.",
            "Enforced strict Git version control methodologies, streamlining code iteration merges and standardizing company deployment workflows.",
          ],
        },
        technologies: ["Laravel", "PHP", "Angular", "JavaScript", "AWS (EC2, S3, RDS)", "MySQL", "Git"],
      },
    ],
    technologies: ["Laravel", "PHP", "Angular", "JavaScript", "AWS (EC2, S3, RDS)", "MySQL", "Git"],
  },
  {
    id: "univalle",
    company: "Universidad del Valle",
    role: {
      es: "Desarrollador Web",
      en: "Web Developer",
    },
    period: {
      es: "Mayo 2015 - Diciembre 2017",
      en: "May 2015 - December 2017",
    },
    location: "Cali, Colombia",
    summary: {
      es: "Desarrollo y mantenimiento de software web institucional seguro de alta utilidad, administración de servidores Linux y optimización de bases de datos relacionales.",
      en: "Developed and maintained high-utility, highly secure institutional web software utilizing structured PHP and JavaScript architectures across Linux nodes.",
    },
    projects: [
      {
        id: "institutional-software",
        title: {
          es: "Sistemas Web Institucionales & Optimización de Rendimiento",
          en: "Institutional Web Systems & Database Tuning",
        },
        subtitle: {
          es: "Arquitecturas estructuradas PHP/JS y Administración de Nodos Linux",
          en: "Structured PHP/JS architectures and Linux Server Administration",
        },
        description: {
          es: "Construcción de herramientas institucionales para la comunidad universitaria con foco en seguridad, disponibilidad ininterrumpida e indexación estratégica en bases de datos.",
          en: "Built mission-critical university web software focusing on strict security, zero downtime, and strategic database index engineering.",
        },
        highlights: {
          es: [
            "Administración y optimización de configuraciones en nodos de servidores Linux para garantizar disponibilidad ininterrumpida.",
            "Gestión y ajuste fino de bases de datos relacionales PostgreSQL y MySQL mediante indexación estratégica y eliminación de cuellos de botella.",
          ],
          en: [
            "Administered and optimized production server configurations across Linux-based nodes to guarantee uninterrupted university system uptime.",
            "Managed and streamlined PostgreSQL and MySQL relational databases via strategic index engineering and query bottlenecks execution fine-tuning.",
          ],
        },
        technologies: ["PHP", "JavaScript", "Linux", "PostgreSQL", "MySQL", "Apache"],
      },
    ],
    technologies: ["PHP", "JavaScript", "Linux", "PostgreSQL", "MySQL", "Apache"],
  },
];
