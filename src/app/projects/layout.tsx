import type { Metadata } from "next";
import { SITE } from "@/data/site";

const title = "Projetos backend: APIs RESTful e SaaS";
const description =
  "Brasko, FSM — Field Service Management, Garimpei API REST, Clone TabNews e Task Manager CLI: projetos de João Gabriel Luciano em TypeScript, Java, JavaScript e Python.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE.name,
    url: "/projects",
    title: `${title} | ${SITE.name}`,
    description,
    images: "/opengraph-image"
  }
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
