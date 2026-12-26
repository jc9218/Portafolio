import { SiteTechItem } from "./types";

export const SITE_TECH_STACK: SiteTechItem[] = [
  {
    name: "Next.js 16 (App Router)",
    category: {
      es: "Framework & SSR",
      en: "Framework & SSR",
    },
    description: {
      es: "Arquitectura híbrida con Server Components y Turbopack para compilación y renderizado instantáneo.",
      en: "Hybrid architecture featuring React Server Components and Turbopack for sub-second speeds.",
    },
    badge: "Next.js 16",
  },
  {
    name: "React 19",
    category: {
      es: "Librería de UI",
      en: "UI Library",
    },
    description: {
      es: "Última generación de React con Server Components nativos y renderizado concurrente sin bloqueos.",
      en: "Latest React generation leveraging native Server Components and concurrent rendering.",
    },
    badge: "React 19",
  },
  {
    name: "TypeScript (Strict Mode)",
    category: {
      es: "Lenguaje & Tipado",
      en: "Language & Types",
    },
    description: {
      es: "Seguridad de tipos estricta en esquemas de datos, componentes e interfaces sin tipos 'any'.",
      en: "Strict end-to-end typing across data schemas, components, and interfaces with zero 'any' types.",
    },
    badge: "TypeScript",
  },
  {
    name: "Tailwind CSS v4",
    category: {
      es: "Motor de Estilos",
      en: "Styling Engine",
    },
    description: {
      es: "Motor CSS moderno v4 con @import 'tailwindcss' y variables semánticas para temas oscuro, claro y estacionales.",
      en: "Modern v4 engine utilizing @import 'tailwindcss' and semantic design tokens for dark, light, and seasonal themes.",
    },
    badge: "Tailwind v4",
  },
  {
    name: "Yarn 4.19 (Berry)",
    category: {
      es: "Gestor de Paquetes",
      en: "Package Manager",
    },
    description: {
      es: "Gestión determinista de dependencias de alta velocidad con nodeLinker: node-modules y corepack.",
      en: "High-speed deterministic dependency management configured with nodeLinker: node-modules and corepack.",
    },
    badge: "Yarn 4.19",
  },
  {
    name: {
      es: "Cabeceras de Seguridad HTTP",
      en: "HTTP Security Headers",
    },
    category: {
      es: "Seguridad & Hardening",
      en: "Security & Hardening",
    },
    description: {
      es: "Hardening OWASP en next.config.ts: CSP, HSTS estricto, X-Frame-Options (DENY), nosniff, Referrer-Policy y Permissions-Policy.",
      en: "OWASP hardening in next.config.ts: CSP, strict HSTS, X-Frame-Options (DENY), nosniff, Referrer-Policy, and Permissions-Policy.",
    },
    badge: "OWASP / CSP",
  },
  {
    name: "Lucide React & Custom SVG",
    category: {
      es: "Iconografía & Vectores",
      en: "Iconography & Vectors",
    },
    description: {
      es: "Iconos técnicos vectoriales y componentes SVG dedicados para marcas (GitHub, LinkedIn).",
      en: "Vector technical icons and dedicated brand SVG components with zero bundle overhead.",
    },
    badge: "Icons",
  },
  {
    name: "Geist Sans & Mono",
    category: {
      es: "Tipografía & Diseño",
      en: "Typography & Design",
    },
    description: {
      es: "Sistema tipográfico de precisión diseñado para interfaces técnicas de alto contraste.",
      en: "Precision typographic system engineered for high-contrast technical interfaces.",
    },
    badge: "Fonts",
  },
  {
    name: "Schema.org JSON-LD & SEO",
    category: {
      es: "SEO Técnico & Semántica",
      en: "Technical SEO & Semantics",
    },
    description: {
      es: "Grafo estructurado JSON-LD, tarjetas OpenGraph/Twitter PNG dinámicas, sitemap.xml, robots.txt y manifiesto PWA.",
      en: "Structured JSON-LD graph, dynamic PNG OpenGraph/Twitter cards, sitemap.xml, robots.txt, and PWA manifest.",
    },
    badge: "JSON-LD / OG",
  },
  {
    name: "Git & GitHub Actions",
    category: {
      es: "Control de Versiones & CI",
      en: "Version Control & CI",
    },
    description: {
      es: "Integración continua automatizada y despliegues atómicos ante cada actualización del repositorio.",
      en: "Automated continuous integration workflows and atomic deployments triggered on every repository push.",
    },
    badge: "CI / CD",
  },
  {
    name: "Vercel Edge Network",
    category: {
      es: "Cloud & Despliegue",
      en: "Cloud & Deployment",
    },
    description: {
      es: "Despliegue continuo con cada commit a GitHub, certificados SSL y distribución global en el Edge.",
      en: "Automated CI/CD with every commit, automated SSL, and global edge delivery.",
    },
    badge: "Vercel",
  },
  {
    name: "Antigravity",
    category: {
      es: "Ingeniería Agéntica & IA",
      en: "Agentic Engineering & AI",
    },
    description: {
      es: "Desarrollo asistido y acelerado con agentes autónomos de IA (Antigravity), optimizando arquitectura, rendimiento y código limpio.",
      en: "Accelerated development using autonomous AI coding agents (Antigravity), streamlining architecture, performance, and clean code.",
    },
    badge: "Antigravity",
  },
];
