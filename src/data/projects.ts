import type { Dictionary } from "@/i18n/dictionaries";

export interface Project {
  id: keyof Dictionary["projects"]["descriptions"];
  name: string;
  description: string;
  techs: string;
  language: "TypeScript" | "Java" | "JavaScript" | "Python";
  url: string;
  /** set when url points to the live product instead of the code */
  productLabel?: string;
}

type ProjectBase = Omit<Project, "description">;

const PROJECT_BASE: ProjectBase[] = [
  {
    id: "brasko",
    name: "Brasko",
    techs: "Next.js 15, TypeScript, Drizzle ORM, Neon Postgres, Cloudflare Workers",
    language: "TypeScript",
    url: "https://usebrasko.com.br",
    productLabel: "usebrasko.com.br"
  },
  {
    id: "fsm",
    name: "FSM — Field Service Management",
    techs: "Java 21, Spring Boot 3.3, PostgreSQL, Docker, ArchUnit, Testcontainers",
    language: "Java",
    url: "https://github.com/jglucian0/fsm"
  },
  {
    id: "garimpei",
    name: "Garimpei API REST",
    techs: "JavaScript, Node.js, RESTful APIs",
    language: "JavaScript",
    url: "https://github.com/jglucian0/garimpei-api-rest"
  },
  {
    id: "tabnews",
    name: "Clone TabNews",
    techs: "JavaScript, Node.js, CI/CD",
    language: "JavaScript",
    url: "https://github.com/jglucian0/clone-tabnews"
  },
  {
    id: "taskManager",
    name: "Task Manager CLI",
    techs: "Python, JSON",
    language: "Python",
    url: "https://github.com/jglucian0/task-manager-cli"
  }
];

export function getProjects(dict: Dictionary): Project[] {
  return PROJECT_BASE.map((p) => ({ ...p, description: dict.projects.descriptions[p.id] }));
}
