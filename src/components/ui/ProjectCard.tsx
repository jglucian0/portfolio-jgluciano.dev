import { VscFolder } from "react-icons/vsc";
import { FaJava } from "react-icons/fa";
import { SiPython, SiJavascript, SiTypescript } from "react-icons/si";
import { JSX } from "react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  stackLabel: string;
}

const languageIcons: Record<Project["language"], JSX.Element> = {
  Python: <SiPython className="text-blue-400" size={14} />,
  Java: <FaJava className="text-orange-400" size={14} />,
  JavaScript: <SiJavascript className="text-yellow-400" size={14} />,
  TypeScript: <SiTypescript className="text-blue-500" size={14} />
};

export function ProjectCard({ project, stackLabel }: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-3 p-5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-card)] hover:border-[var(--text-muted)] transition-colors h-full">
      <div className="flex items-center gap-2">
        <VscFolder className="text-[var(--text-primary)]" size={18} />
        <h3 className="font-semibold text-lg text-[var(--text-primary)]">
          {/* stretched link: the whole card opens project.url */}
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
            {project.name}
          </a>
        </h3>
      </div>

      <p className="text-[var(--text-muted)] text-sm flex-1 leading-relaxed">
        {project.description}
      </p>

      {/* Exibe a stack de forma discreta em texto (sem quebrar o visual original) */}
      <p className="text-[12px] text-[var(--text-dim)] leading-relaxed">
        <span className="font-semibold text-[var(--text-muted)]">{stackLabel} </span>
        {project.techs}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-dim)] pt-2">
        <span className="flex items-center gap-2 font-medium text-[var(--text-muted)]">
          {languageIcons[project.language]}
          {project.language}
        </span>
        {project.productLabel && (
          <span className="font-semibold text-[var(--accent)]">{project.productLabel}</span>
        )}
      </div>
    </div>
  );
}