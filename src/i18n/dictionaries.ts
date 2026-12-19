import type { Locale } from "./config";

export interface ExperienceText {
  role: string;
  period: string;
  location: string;
  details: string[];
}

export interface Dictionary {
  site: {
    title: string;
    description: string;
    jobTitle: string;
    keywords: string[];
    ogTagline: string;
    ogAvailability: string;
  };
  nav: {
    home: string;
    projects: string;
    themeToggle: string;
    language: string;
    mainNav: string;
  };
  footer: {
    logoAlt: string;
  };
  home: {
    headline: string;
    hero: string;
    availability: string;
    contactCta: string;
    viewProjects: string;
    aboutHeading: string;
    bio: {
      intro: { before: string; brasko: string; after: string };
      stack: { before: string; strong: string; after: string };
      frontend: string;
      availability: string;
    };
    avatarAlt: string;
    skillsHeading: string;
    recentProjects: string;
    viewProduct: string;
    experiences: string;
    experience: {
      own: ExperienceText;
      nexas: ExperienceText;
    };
  };
  skills: {
    languages: { category: string; text: string };
    frameworks: { category: string; text: string };
    databases: { category: string; text: string };
    devops: { category: string; text: string };
    quality: { category: string; text: string };
  };
  experienceCard: { collapse: string; expand: string };
  projects: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    github: string;
    heading: string;
    goTo: string;
    seeMore: string;
    stack: string;
    contributions: string;
    descriptions: Record<
      "brasko" | "fsm" | "garimpei" | "tabnews" | "taskManager",
      string
    >;
  };
  contact: {
    email: string;
    portfolio: string;
    lead1: string;
    lead2: string;
  };
}

const pt: Dictionary = {
  site: {
    title: "João Gabriel Luciano — Desenvolvedor Backend Node.js, Java & TypeScript",
    description:
      "Desenvolvedor backend em Londrina-PR: Node.js, Java e TypeScript, APIs RESTful, sistemas ERP/SaaS e produtos em produção. Disponível para vagas e freelance.",
    jobTitle: "Desenvolvedor Backend",
    keywords: [
      "desenvolvedor backend",
      "Node.js",
      "Java",
      "TypeScript",
      "Spring Boot",
      "API REST",
      "ERP",
      "SaaS",
      "freelance",
      "Londrina",
    ],
    ogTagline: "Desenvolvedor Backend — Node.js, Java & TypeScript",
    ogAvailability: "Disponível para vagas backend e projetos freelance",
  },
  nav: {
    home: "início",
    projects: "projetos",
    themeToggle: "Alternar tema",
    language: "Idioma",
    mainNav: "Navegação principal",
  },
  footer: { logoAlt: "Logo jgluciano.dev" },
  home: {
    headline: "Desenvolvedor Backend — Node.js, Java & TypeScript",
    hero: "Construo APIs RESTful, sistemas ERP/SaaS e produtos em produção, com testes automatizados, Cloudflare e AWS.",
    availability: "Disponível para vagas backend e projetos freelance",
    contactCta: "Entre em contato",
    viewProjects: "Ver projetos",
    aboutHeading: "Sobre",
    bio: {
      intro: {
        before:
          "Sou João Gabriel Luciano, desenvolvedor backend em Londrina-PR. Atuei com ERP e BPMS na NexaS One, crio a ",
        brasko: "Brasko",
        after:
          " — SaaS em produção para restaurantes e deliverys — e desenvolvo projetos freelance de backend sob demanda.",
      },
      stack: {
        before: "Trabalho com ",
        strong: "Node.js, JavaScript/TypeScript e Java",
        after:
          " (foco crescente em Spring Boot), PostgreSQL e Redis, e entrego o ciclo completo: modelagem de dados, backend, testes automatizados e de integração, CI/CD e deploy com Docker, AWS e Cloudflare (Workers, Pages, R2 e Queues). Também trabalho com pipelines com apoio de IA para acelerar desenvolvimento e testes, sem abrir mão de revisão e qualidade.",
      },
      frontend:
        "Embora meu foco seja backend, contribuo no frontend com React e Next.js quando o projeto precisa.",
      availability: "Disponível para vagas backend (remoto/híbrido) e projetos freelance.",
    },
    avatarAlt: "João Gabriel Luciano, desenvolvedor backend",
    skillsHeading: "Habilidades",
    recentProjects: "Projetos recentes",
    viewProduct: "Ver produto:",
    experiences: "Experiências",
    experience: {
      own: {
        role: "Desenvolvedor Backend (Freelance)",
        period: "Out 2025 – Presente",
        location: "Londrina, PR (Remoto)",
        details: [
          "Arquitetura e desenvolvimento de aplicações backend escaláveis e APIs RESTful focadas em regras de negócio reais.",
          "Trabalho com backend conforme a demanda — Node.js, JavaScript/TypeScript e Java (foco crescente em Spring Boot) — e Python quando o projeto exige.",
          "Modelagem e otimização de bancos de dados relacionais e em memória com PostgreSQL e Redis.",
          "Testes automatizados e de integração, pipelines de CI/CD e deploy com Docker, AWS e Cloudflare.",
          "Produtos próprios: Brasko (SaaS para restaurantes, em produção) e FSM (gestão para prestadores de serviço em campo, em Java, em desenvolvimento).",
        ],
      },
      nexas: {
        role: "Desenvolvedor Backend",
        period: "Set 2025 – Out 2025",
        location: "Maringá, PR (Remoto)",
        details: [
          "Desenvolvimento backend de sistemas ERP e BPMS, com foco em arquitetura escalável, integrações e automação de processos.",
          "Criação de formulários dinâmicos via API REST em Node.js e Express.js, com Sequelize para integração com bancos relacionais.",
          "Desenvolvimento de endpoints RESTful em Node.js, com validação de dados, documentação Swagger e integração com serviços externos.",
          "Correção e otimização de endpoints legados em Java com Spring Boot, melhorando estabilidade e performance.",
          "Integração de sistemas de pagamento e soluções de assinatura, garantindo fluxos seguros e eficientes.",
        ],
      },
    },
  },
  skills: {
    languages: { category: "Linguagens:", text: "Java, JavaScript, TypeScript, Node.js, Python, SQL" },
    frameworks: { category: "Frameworks:", text: "Spring Boot, Express.js, Next.js, FastAPI, Django, React" },
    databases: { category: "Bancos de dados:", text: "PostgreSQL, MySQL, Redis, Neon Postgres, Drizzle ORM, Sequelize" },
    devops: {
      category: "DevOps e Cloud:",
      text: "Docker, CI/CD, AWS (EC2, S3, Lambda, VPC, IAM), Cloudflare (Workers, Pages, R2, D1, Queues, Turnstile), Git, GitHub",
    },
    quality: {
      category: "Qualidade:",
      text: "Testes automatizados, testes de integração, TDD, Vitest, Testcontainers, ArchUnit, Swagger",
    },
  },
  experienceCard: { collapse: "Clique para recolher", expand: "Clique para expandir" },
  projects: {
    metaTitle: "Projetos backend: APIs RESTful e SaaS",
    metaDescription:
      "Brasko, FSM — Field Service Management, Garimpei API REST, Clone TabNews e Task Manager CLI: projetos de João Gabriel Luciano em TypeScript, Java, JavaScript e Python.",
    h1: "Projetos de backend: APIs RESTful, sistemas ERP/SaaS e produtos em produção.",
    github: "GITHUB",
    heading: "Projetos",
    goTo: "Ir para o projeto",
    seeMore: "Veja mais no GitHub",
    stack: "Stack:",
    contributions: "{{count}} contribuições no último ano",
    descriptions: {
      brasko:
        "SaaS multiloja em produção para restaurantes e deliverys: cardápio digital próprio, PDV, salão, app de entregador, estoque, financeiro e atendente de IA no WhatsApp, com 0% de comissão por pedido. 2.567 testes em 306 arquivos.",
      fsm: "Sistema de gestão para prestadores de serviço em campo, em monólito modular com Clean Architecture e TDD.",
      garimpei:
        "API RESTful que extrai preço, título, imagem e link de marketplaces para afiliados, de forma rápida e segura.",
      tabnews:
        "Implementação do TabNews (curso.dev) com testes automatizados, padronização de erros e CI/CD.",
      taskManager: "Gerenciador de tarefas em Python puro, com POO, organização modular e persistência em JSON.",
    },
  },
  contact: {
    email: "E-mail",
    portfolio: "Portfólio",
    lead1: "Vamos conversar sobre a sua vaga ou projeto de backend?",
    lead2: "Respondo pelo LinkedIn e pelo GitHub — e você pode ver meu trabalho em produção na Brasko.",
  },
};

const en: Dictionary = {
  site: {
    title: "João Gabriel Luciano — Backend Developer (Node.js, Java & TypeScript)",
    description:
      "Backend developer based in Londrina, Brazil: Node.js, Java and TypeScript, RESTful APIs, ERP/SaaS systems and production-grade products. Open to full-time roles and freelance work.",
    jobTitle: "Backend Developer",
    keywords: [
      "backend developer",
      "Node.js",
      "Java",
      "TypeScript",
      "Spring Boot",
      "REST API",
      "ERP",
      "SaaS",
      "freelance",
      "remote",
    ],
    ogTagline: "Backend Developer — Node.js, Java & TypeScript",
    ogAvailability: "Open to backend roles and freelance projects",
  },
  nav: {
    home: "home",
    projects: "projects",
    themeToggle: "Toggle theme",
    language: "Language",
    mainNav: "Main navigation",
  },
  footer: { logoAlt: "jgluciano.dev logo" },
  home: {
    headline: "Backend Developer — Node.js, Java & TypeScript",
    hero: "I build RESTful APIs, ERP/SaaS systems and production-grade products, with automated testing, Cloudflare and AWS.",
    availability: "Open to backend roles and freelance projects",
    contactCta: "Get in touch",
    viewProjects: "View projects",
    aboutHeading: "About",
    bio: {
      intro: {
        before:
          "I'm João Gabriel Luciano, a backend developer based in Londrina, Brazil. I worked on ERP and BPMS systems at NexaS One, I'm building ",
        brasko: "Brasko",
        after:
          " — a SaaS in production for restaurants and delivery businesses — and I take on freelance backend projects on demand.",
      },
      stack: {
        before: "I work with ",
        strong: "Node.js, JavaScript/TypeScript and Java",
        after:
          " (with a growing focus on Spring Boot), PostgreSQL and Redis, and I deliver the full cycle: data modeling, backend, automated and integration testing, CI/CD and deployment with Docker, AWS and Cloudflare (Workers, Pages, R2 and Queues). I also use AI-assisted pipelines to speed up development and testing, without giving up on review and quality.",
      },
      frontend:
        "Although my focus is backend, I contribute on the frontend with React and Next.js when a project needs it.",
      availability: "Open to backend roles (remote/hybrid) and freelance projects.",
    },
    avatarAlt: "João Gabriel Luciano, backend developer",
    skillsHeading: "Skills",
    recentProjects: "Recent projects",
    viewProduct: "View product:",
    experiences: "Experience",
    experience: {
      own: {
        role: "Backend Developer (Freelance)",
        period: "Oct 2025 – Present",
        location: "Londrina, Brazil (Remote)",
        details: [
          "Architecture and development of scalable backend applications and RESTful APIs focused on real business rules.",
          "Backend work as demand requires — Node.js, JavaScript/TypeScript and Java (growing focus on Spring Boot) — and Python when the project calls for it.",
          "Modeling and optimization of relational and in-memory databases with PostgreSQL and Redis.",
          "Automated and integration testing, CI/CD pipelines and deployment with Docker, AWS and Cloudflare.",
          "Own products: Brasko (SaaS for restaurants, in production) and FSM (field service management in Java, in development).",
        ],
      },
      nexas: {
        role: "Backend Developer",
        period: "Sep 2025 – Oct 2025",
        location: "Maringá, Brazil (Remote)",
        details: [
          "Backend development of ERP and BPMS systems, focused on scalable architecture, integrations and process automation.",
          "Built dynamic forms through a REST API in Node.js and Express.js, using Sequelize to integrate with relational databases.",
          "Developed RESTful endpoints in Node.js with data validation, Swagger documentation and integration with external services.",
          "Fixed and optimized legacy Java endpoints with Spring Boot, improving stability and performance.",
          "Integrated payment systems and subscription solutions, ensuring secure and efficient flows.",
        ],
      },
    },
  },
  skills: {
    languages: { category: "Languages:", text: "Java, JavaScript, TypeScript, Node.js, Python, SQL" },
    frameworks: { category: "Frameworks:", text: "Spring Boot, Express.js, Next.js, FastAPI, Django, React" },
    databases: { category: "Databases:", text: "PostgreSQL, MySQL, Redis, Neon Postgres, Drizzle ORM, Sequelize" },
    devops: {
      category: "DevOps & Cloud:",
      text: "Docker, CI/CD, AWS (EC2, S3, Lambda, VPC, IAM), Cloudflare (Workers, Pages, R2, D1, Queues, Turnstile), Git, GitHub",
    },
    quality: {
      category: "Quality:",
      text: "Automated testing, integration testing, TDD, Vitest, Testcontainers, ArchUnit, Swagger",
    },
  },
  experienceCard: { collapse: "Click to collapse", expand: "Click to expand" },
  projects: {
    metaTitle: "Backend projects: RESTful APIs and SaaS",
    metaDescription:
      "Brasko, FSM — Field Service Management, Garimpei REST API, TabNews Clone and Task Manager CLI: projects by João Gabriel Luciano in TypeScript, Java, JavaScript and Python.",
    h1: "Backend projects: RESTful APIs, ERP/SaaS systems and production-grade products.",
    github: "GITHUB",
    heading: "Projects",
    goTo: "Go to project",
    seeMore: "See more on GitHub",
    stack: "Stack:",
    contributions: "{{count}} contributions in the last year",
    descriptions: {
      brasko:
        "Multi-store SaaS in production for restaurants and delivery businesses: own digital menu, POS, dine-in, courier app, inventory, finance and an AI assistant on WhatsApp, with 0% commission per order. 2,567 tests across 306 files.",
      fsm: "Management system for field service providers, built as a modular monolith with Clean Architecture and TDD.",
      garimpei:
        "RESTful API that extracts price, title, image and link from marketplaces for affiliates, quickly and securely.",
      tabnews:
        "Implementation of TabNews (curso.dev) with automated tests, standardized error handling and CI/CD.",
      taskManager: "Task manager in pure Python, with OOP, modular organization and JSON persistence.",
    },
  },
  contact: {
    email: "Email",
    portfolio: "Portfolio",
    lead1: "Let's talk about your backend role or project?",
    lead2: "I reply on LinkedIn and GitHub — and you can see my work in production at Brasko.",
  },
};

const es: Dictionary = {
  site: {
    title: "João Gabriel Luciano — Desarrollador Backend (Node.js, Java y TypeScript)",
    description:
      "Desarrollador backend en Londrina, Brasil: Node.js, Java y TypeScript, APIs RESTful, sistemas ERP/SaaS y productos en producción. Disponible para empleo y proyectos freelance.",
    jobTitle: "Desarrollador Backend",
    keywords: [
      "desarrollador backend",
      "Node.js",
      "Java",
      "TypeScript",
      "Spring Boot",
      "API REST",
      "ERP",
      "SaaS",
      "freelance",
      "remoto",
    ],
    ogTagline: "Desarrollador Backend — Node.js, Java y TypeScript",
    ogAvailability: "Disponible para puestos backend y proyectos freelance",
  },
  nav: {
    home: "inicio",
    projects: "proyectos",
    themeToggle: "Cambiar tema",
    language: "Idioma",
    mainNav: "Navegación principal",
  },
  footer: { logoAlt: "Logo de jgluciano.dev" },
  home: {
    headline: "Desarrollador Backend — Node.js, Java y TypeScript",
    hero: "Construyo APIs RESTful, sistemas ERP/SaaS y productos en producción, con pruebas automatizadas, Cloudflare y AWS.",
    availability: "Disponible para puestos backend y proyectos freelance",
    contactCta: "Contáctame",
    viewProjects: "Ver proyectos",
    aboutHeading: "Sobre mí",
    bio: {
      intro: {
        before:
          "Soy João Gabriel Luciano, desarrollador backend en Londrina, Brasil. Trabajé con ERP y BPMS en NexaS One, creo ",
        brasko: "Brasko",
        after:
          " — un SaaS en producción para restaurantes y deliverys — y desarrollo proyectos freelance de backend bajo demanda.",
      },
      stack: {
        before: "Trabajo con ",
        strong: "Node.js, JavaScript/TypeScript y Java",
        after:
          " (con un enfoque creciente en Spring Boot), PostgreSQL y Redis, y entrego el ciclo completo: modelado de datos, backend, pruebas automatizadas y de integración, CI/CD y despliegue con Docker, AWS y Cloudflare (Workers, Pages, R2 y Queues). También uso pipelines con apoyo de IA para acelerar el desarrollo y las pruebas, sin renunciar a la revisión ni a la calidad.",
      },
      frontend:
        "Aunque mi enfoque es el backend, colaboro en el frontend con React y Next.js cuando el proyecto lo necesita.",
      availability: "Disponible para puestos backend (remoto/híbrido) y proyectos freelance.",
    },
    avatarAlt: "João Gabriel Luciano, desarrollador backend",
    skillsHeading: "Habilidades",
    recentProjects: "Proyectos recientes",
    viewProduct: "Ver producto:",
    experiences: "Experiencia",
    experience: {
      own: {
        role: "Desarrollador Backend (Freelance)",
        period: "Oct 2025 – Presente",
        location: "Londrina, Brasil (Remoto)",
        details: [
          "Arquitectura y desarrollo de aplicaciones backend escalables y APIs RESTful centradas en reglas de negocio reales.",
          "Trabajo de backend según la demanda — Node.js, JavaScript/TypeScript y Java (enfoque creciente en Spring Boot) — y Python cuando el proyecto lo requiere.",
          "Modelado y optimización de bases de datos relacionales y en memoria con PostgreSQL y Redis.",
          "Pruebas automatizadas y de integración, pipelines de CI/CD y despliegue con Docker, AWS y Cloudflare.",
          "Productos propios: Brasko (SaaS para restaurantes, en producción) y FSM (gestión para prestadores de servicios en campo, en Java, en desarrollo).",
        ],
      },
      nexas: {
        role: "Desarrollador Backend",
        period: "Sep 2025 – Oct 2025",
        location: "Maringá, Brasil (Remoto)",
        details: [
          "Desarrollo backend de sistemas ERP y BPMS, con foco en arquitectura escalable, integraciones y automatización de procesos.",
          "Creación de formularios dinámicos mediante API REST en Node.js y Express.js, con Sequelize para la integración con bases de datos relacionales.",
          "Desarrollo de endpoints RESTful en Node.js, con validación de datos, documentación Swagger e integración con servicios externos.",
          "Corrección y optimización de endpoints heredados en Java con Spring Boot, mejorando la estabilidad y el rendimiento.",
          "Integración de sistemas de pago y soluciones de suscripción, garantizando flujos seguros y eficientes.",
        ],
      },
    },
  },
  skills: {
    languages: { category: "Lenguajes:", text: "Java, JavaScript, TypeScript, Node.js, Python, SQL" },
    frameworks: { category: "Frameworks:", text: "Spring Boot, Express.js, Next.js, FastAPI, Django, React" },
    databases: { category: "Bases de datos:", text: "PostgreSQL, MySQL, Redis, Neon Postgres, Drizzle ORM, Sequelize" },
    devops: {
      category: "DevOps y Cloud:",
      text: "Docker, CI/CD, AWS (EC2, S3, Lambda, VPC, IAM), Cloudflare (Workers, Pages, R2, D1, Queues, Turnstile), Git, GitHub",
    },
    quality: {
      category: "Calidad:",
      text: "Pruebas automatizadas, pruebas de integración, TDD, Vitest, Testcontainers, ArchUnit, Swagger",
    },
  },
  experienceCard: { collapse: "Haz clic para contraer", expand: "Haz clic para expandir" },
  projects: {
    metaTitle: "Proyectos backend: APIs RESTful y SaaS",
    metaDescription:
      "Brasko, FSM — Field Service Management, Garimpei API REST, Clon de TabNews y Task Manager CLI: proyectos de João Gabriel Luciano en TypeScript, Java, JavaScript y Python.",
    h1: "Proyectos de backend: APIs RESTful, sistemas ERP/SaaS y productos en producción.",
    github: "GITHUB",
    heading: "Proyectos",
    goTo: "Ir al proyecto",
    seeMore: "Ver más en GitHub",
    stack: "Stack:",
    contributions: "{{count}} contribuciones en el último año",
    descriptions: {
      brasko:
        "SaaS multitienda en producción para restaurantes y deliverys: menú digital propio, punto de venta, salón, app de repartidor, inventario, finanzas y asistente de IA en WhatsApp, con 0% de comisión por pedido. 2.567 pruebas en 306 archivos.",
      fsm: "Sistema de gestión para prestadores de servicios en campo, como monolito modular con Clean Architecture y TDD.",
      garimpei:
        "API RESTful que extrae precio, título, imagen y enlace de marketplaces para afiliados, de forma rápida y segura.",
      tabnews:
        "Implementación de TabNews (curso.dev) con pruebas automatizadas, estandarización de errores y CI/CD.",
      taskManager: "Gestor de tareas en Python puro, con POO, organización modular y persistencia en JSON.",
    },
  },
  contact: {
    email: "Correo",
    portfolio: "Portafolio",
    lead1: "¿Hablamos sobre tu vacante o proyecto de backend?",
    lead2: "Respondo por LinkedIn y GitHub — y puedes ver mi trabajo en producción en Brasko.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
