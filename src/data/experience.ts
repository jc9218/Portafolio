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
      es: "Julio 2021 – Agosto 2026",
      en: "July 2021 – August 2026",
    },
    location: {
      es: "Remoto / Colombia",
      en: "Remote / Colombia",
    },
    summary: {
      es: "Responsable del diseño arquitectónico, liderazgo técnico y despliegue automatizado de plataformas digitales empresariales para organizaciones globales de escala intensiva.",
      en: "Accountable for architectural design, technical guidance, and automated deployment of enterprise digital platforms for scale-intensive global organizations.",
    },
    projects: [
      {
        id: "aplyca-tech-lead",
        title: {
          es: "Liderazgo Técnico & Arquitectura Empresarial",
          en: "Technical Leadership & Enterprise Architecture",
        },
        subtitle: {
          es: "Dirección de equipos (2–4 ingenieros), CI/CD, SLAs y Gobierno Cloud",
          en: "Engineering Team Lead (2–4 devs), CI/CD, SLAs & Cloud Governance",
        },
        description: {
          es: "Coordinación técnica de equipos multifuncionales, definición de estándares de arquitectura desacoplada, mentoría y automatización de despliegues en entornos críticos.",
          en: "Technical leadership of cross-functional squads, decoupled architecture standards, engineering mentoring, and automated delivery governance across critical environments.",
        },
        highlights: {
          es: [
            "Liderazgo técnico de un equipo ágil de 2 a 4 ingenieros en plataforma de utilidad pública-privada de alto impacto, asegurando entregas bajo estrictos SLAs corporativos.",
            "Ingeniería de automatización DevOps extremo a extremo con GitHub Actions y GitLab CI/CD, reduciendo tiempos y costos de despliegue en AWS, Docker y Vercel.",
            "Revisiones continuas de arquitectura, eliminación de deuda técnica y auditoría de seguridad en pasarelas bancarias y flujos transaccionales críticos.",
          ],
          en: [
            "Led an agile squad of 2 to 4 engineers for a high-impact public-private digital transformation platform, hitting strict corporate SLA milestones.",
            "Engineered end-to-end DevOps automation with GitHub Actions and GitLab CI/CD pipelines, reducing release cycle overheads on AWS, Docker, and Vercel.",
            "Conducted continuous architecture reviews, technical debt elimination, and security remediation across high-stakes banking and payment workflows.",
          ],
        },
        technologies: ["AWS", "Vercel", "Docker", "GitHub Actions", "GitLab CI/CD"],
      },
      {
        id: "aplyca-fullstack",
        title: {
          es: "Desarrollo Full Stack Senior (Headless Commerce & Ticketing)",
          en: "Senior Full Stack Development (Headless Commerce & Ticketing)",
        },
        subtitle: {
          es: "Next.js + Ibexa DXP + Contentful + Commerce Layer + PHP/Symfony",
          en: "Next.js + Ibexa DXP + Contentful + Commerce Layer + PHP/Symfony",
        },
        description: {
          es: "Implementación hands-on de ecosistemas de comercio headless, integraciones GraphQL/REST y sistemas web transaccionales de ticketing masivo de alta disponibilidad.",
          en: "Hands-on engineering of decoupled headless commerce ecosystems, GraphQL/REST integrations, and high-availability mass-scale transactional ticketing systems.",
        },
        highlights: {
          es: [
            "Construcción de entornos web headless de alto rendimiento con Next.js, React, TypeScript, Ibexa DXP, Contentful y Commerce Layer, optimizando Core Web Vitals y conversión de checkout.",
            "Integración de microservicios de catálogos densos de terceros, sincronización de inventario en tiempo real y facturación multidivisa mediante GraphQL y REST.",
            "Desarrollo y estabilización de mecanismos de checkout y pasarelas de pago con PHP/Symfony, PostgreSQL y MySQL, procesando miles de compras concurrentes sin interrupciones.",
          ],
          en: [
            "Engineered high-performance headless storefronts with Next.js, React, TypeScript, Ibexa DXP, Contentful, and Commerce Layer, driving Core Web Vitals and checkout conversion gains.",
            "Integrated dense third-party catalog microservices, real-time inventory sync, and multi-currency billing engines via GraphQL and RESTful APIs.",
            "Built and stabilized transactional checkout and payment pipelines with PHP/Symfony, PostgreSQL, and MySQL, handling thousands of concurrent purchases seamlessly.",
          ],
        },
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Ibexa DXP",
          "Commerce Layer",
          "Contentful",
          "PHP",
          "Symfony",
          "GraphQL",
          "REST APIs",
          "PostgreSQL",
          "MySQL",
        ],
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
      "AWS",
      "Vercel",
      "Docker",
      "GitHub Actions",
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
      es: "Enero 2018 – Mayo 2021",
      en: "January 2018 – May 2021",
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
      es: "Mayo 2015 – Diciembre 2017",
      en: "May 2015 – December 2017",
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
