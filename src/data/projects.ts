export interface Project {
  name: string;
  description: string;
  techs: string;
  language: "TypeScript" | "Java" | "JavaScript" | "Python";
  url: string;
  /** set when url points to the live product instead of the code */
  productLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    name: "Brasko",
    description: "SaaS multiloja em produção para restaurantes e deliverys: cardápio digital próprio, PDV, salão, app de entregador, estoque, financeiro e atendente de IA no WhatsApp, com 0% de comissão por pedido. 2.567 testes em 306 arquivos.",
    techs: "Next.js 15, TypeScript, Drizzle ORM, Neon Postgres, Cloudflare Workers",
    language: "TypeScript",
    url: "https://usebrasko.com.br",
    productLabel: "usebrasko.com.br"
  },
  {
    name: "FSM — Field Service Management",
    description: "Sistema de gestão para prestadores de serviço em campo, em monólito modular com Clean Architecture e TDD.",
    techs: "Java 21, Spring Boot 3.3, PostgreSQL, Docker, ArchUnit, Testcontainers",
    language: "Java",
    url: "https://github.com/jglucian0/fsm"
  },
  {
    name: "Garimpei API REST",
    description: "API RESTful que extrai preço, título, imagem e link de marketplaces para afiliados, de forma rápida e segura.",
    techs: "JavaScript, Node.js, APIs RESTful",
    language: "JavaScript",
    url: "https://github.com/jglucian0/garimpei-api-rest"
  },
  {
    name: "Clone TabNews",
    description: "Implementação do TabNews (curso.dev) com testes automatizados, padronização de erros e CI/CD.",
    techs: "JavaScript, Node.js, testes automatizados, CI/CD",
    language: "JavaScript",
    url: "https://github.com/jglucian0/clone-tabnews"
  },
  {
    name: "Task Manager CLI",
    description: "Gerenciador de tarefas em Python puro, com POO, organização modular e persistência em JSON.",
    techs: "Python, POO, JSON",
    language: "Python",
    url: "https://github.com/jglucian0/task-manager-cli"
  }
];
