'use client';

import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { GithubGraph } from "@/components/ui/GithubGraph";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ContactCta } from "@/components/ui/ContactCta";
import { getProjects } from "@/data/projects";
import { useParams } from "next/navigation";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function Projects() {
  const { lang } = useParams<{ lang: string }>();
  const dict = getDictionary(isLocale(lang) ? lang : DEFAULT_LOCALE);
  const PROJECTS = getProjects(dict);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const graphRef = useRef<HTMLDivElement>(null);

  // on narrow screens the graph scrolls sideways: start at the recent end
  useEffect(() => {
    if (graphRef.current) graphRef.current.scrollLeft = graphRef.current.scrollWidth;
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollPosition = scrollRef.current.scrollLeft;
    const itemWidth = scrollRef.current.clientWidth;
    const newIndex = Math.round(scrollPosition / itemWidth);
    setActiveIndex(newIndex);
  };

  const scrollTo = (index: number) => {
    if (!scrollRef.current) return;
    const itemWidth = scrollRef.current.clientWidth;
    scrollRef.current.scrollTo({
      left: index * itemWidth,
      behavior: 'smooth'
    });
  };
  return (
    <div className="w-full relative px-4 md:px-6">
      <div className="w-full flex flex-col gap-4 px-4 md:px-6 py-4 border-x border-[var(--border-primary)] min-h-full">

        <div className="w-full mt-2">
          <h1 className="text-sm md:text-[13px] font-bold text-[var(--text-primary)] uppercase tracking-wide leading-relaxed w-full">
            {dict.projects.h1}
          </h1>
        </div>

        <section className="flex flex-col w-full pt-6 border-t border-[var(--border-secondary)]">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <FaGithub size={16} className="text-[var(--text-primary)]" />
            <h2 className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
              {dict.projects.github}
            </h2>
          </div>
          <div ref={graphRef} className="w-full overflow-x-auto pb-2">
            <div className="min-w-[600px] md:min-w-full">
              <GithubGraph totalCountLabel={dict.projects.contributions} />
            </div>
          </div>
        </section>
      </div>

      <div className="flex justify-center items-start gap-8 mt-12 w-full">
        <section className="flex flex-col items-center gap-1 flex-1 min-w-0 border-x border-[var(--border-primary)] ">
          <div className="w-full px-4 pb-4 pt-3">
            <div className="flex items-center gap-2 mb-3">
              <FaGithub size={16} className="text-[var(--text-primary)]" />
              <h2 className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                {dict.projects.heading}
              </h2>
            </div>

            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2 overflow-x-auto snap-x snap-mandatory sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth"
            >
              {PROJECTS.map((project) => (
                <div
                  key={project.name}
                  className="relative block w-full shrink-0 snap-center h-full hover:-translate-y-1.5 transition-transform duration-300"
                >
                  <ProjectCard project={project} stackLabel={dict.projects.stack} />
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-4 sm:hidden">
              {PROJECTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(idx)}
                  aria-label={`${dict.projects.goTo} ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === idx
                    ? "w-4 bg-[var(--text-primary)]"
                    : "w-1.5 bg-[var(--border-primary)] hover:bg-[var(--text-muted)]"
                    }`}
                />
              ))}
            </div>

            <div className="mt-6 sm:mt-4 flex justify-center">
              <a
                href="https://github.com/jglucian0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--text-secondary)] hover:underline underline-offset-4 transition-all flex items-center gap-2"
              >
                {dict.projects.seeMore} <FaGithub size={14} />
              </a>
            </div>
          </div>
        </section>
      </div>

      <ContactCta dict={dict.contact} />
    </div>
  );
}