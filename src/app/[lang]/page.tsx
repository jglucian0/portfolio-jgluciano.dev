import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/data/site";
import ExperienceCard from "@/components/ui/ExperienceCard";
import avatar_img from "@/assets/avatar.png";
import { FaGithub, FaLinkedin, FaInstagram, FaJava } from "react-icons/fa";
import { ContactCta } from "@/components/ui/ContactCta";
import { getProjects } from "@/data/projects";
import { HTML_LANG, LOCALES, OG_LOCALE, isLocale, languageAlternates, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  SiPython, SiJavascript, SiTypescript, SiNodedotjs, SiFastapi, SiDjango,
  SiExpress, SiReact, SiNextdotjs, SiTailwindcss, SiPostgresql, SiMysql,
  SiSpringboot, SiRedis, SiDocker, SiNginx, SiLinux, SiCloudflare,
  SiGit
} from "react-icons/si";
import { FaAws, FaWhatsapp } from "react-icons/fa";
import { VscFolder } from "react-icons/vsc";

// language-neutral part of the experience entries; role, period, location and details come from the dictionary
const EXPERIENCE_BASE = [
  {
    key: "own" as const,
    company: "jgluciano.dev",
    url: "https://github.com/jglucian0",
    skills: ["Node.js", "Java", "TypeScript", "JavaScript", "Spring Boot", "PostgreSQL", "Redis", "REST API", "Docker", "AWS", "Cloudflare", "CI/CD", "TDD"]
  },
  {
    key: "nexas" as const,
    company: "NexaS One ERP",
    url: undefined,
    skills: ["Node.js", "Express.js", "Sequelize", "Java", "Spring Boot", "REST API", "Swagger", "PostgreSQL", "Git"]
  }
];

// icons per skill group; category labels and the text list come from the dictionary
const SKILL_ICONS = {
  languages: [
    { name: "Java", icon: FaJava, color: "#ED8B00" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Python", icon: SiPython, color: "#3776AB" },
  ],
  frameworks: [
    { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
    { name: "Express", icon: SiExpress, color: "#FFFFFF" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "FastAPI", icon: SiFastapi, color: "#009688" },
    { name: "Django", icon: SiDjango, color: "#44B78B" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  ],
  databases: [
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "Redis", icon: SiRedis, color: "#DC382D" },
  ],
  devops: [
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "AWS", icon: FaAws, color: "#FF9900" },
    { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
    { name: "Nginx", icon: SiNginx, color: "#009639" },
    { name: "Linux", icon: SiLinux, color: "#FCC624" },
  ],
  quality: [],
};

const SKILL_KEYS = ["languages", "frameworks", "databases", "devops", "quality"] as const;

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { site } = getDictionary(lang);

  return {
    alternates: { canonical: localePath(lang), languages: languageAlternates() },
    openGraph: {
      type: "profile",
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      siteName: SITE.name,
      url: localePath(lang),
      title: site.title,
      description: site.description,
    },
  };
}

export default async function Index({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { home } = dict;
  const projects = getProjects(dict);

  const experience = EXPERIENCE_BASE.map(({ key, ...base }) => ({ ...base, ...home.experience[key] }));
  const skills = SKILL_KEYS.map((key) => ({ key, items: SKILL_ICONS[key], ...dict.skills[key] }));

  // schema.org data so search engines identify the person, role and skills
  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE.url}${localePath(lang)}`,
    inLanguage: HTML_LANG[lang],
    mainEntity: {
      "@type": "Person",
      name: SITE.name,
      jobTitle: dict.site.jobTitle,
      description: dict.site.description,
      url: `${SITE.url}${localePath(lang)}`,
      image: `${SITE.url}${avatar_img.src}`,
      address: { "@type": "PostalAddress", addressLocality: "Londrina", addressRegion: "PR", addressCountry: "BR" },
      sameAs: [SITE.linkedin, SITE.github],
      // splits each skills text on the commas outside parentheses
      knowsAbout: [...new Set(skills.flatMap((group) => group.text.split(/, (?![^()]*\))/)))],
    },
  };

  return (
    <div className="w-full relative px-4 md:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      {/* Profile Section */}
      <section className="flex flex-col items-start w-full border-x border-[var(--border-primary)]">
        {/* Name + title header */}
        <div className="flex items-start w-full px-4 py-1 border-b border-[var(--border-primary)]">
          <div className="flex flex-col items-start flex-1">
            <h1 className="text-2xl font-bold leading-8 w-full text-[var(--text-primary)]">
              {SITE.name} ☕
            </h1>
            <p className="text-sm font-normal leading-5 w-full text-[var(--text-muted)]">
              {home.headline}
            </p>
          </div>
        </div>

        {/* Hero: subtitle, availability and CTA */}
        <div className="flex flex-col items-start gap-4 w-full p-4 border-b border-[var(--border-primary)]">
          <p className="text-base md:text-lg leading-7 text-[var(--text-primary)]">
            {home.hero}
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-primary)] bg-[var(--bg-card)] px-3 py-1 text-xs md:text-sm text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
            {home.availability}
          </span>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contato"
              className="inline-flex px-6 py-2.5 justify-center items-center rounded-full shadow-sm hover:opacity-90 transition-opacity bg-[var(--text-primary)] text-sm font-bold leading-5 text-[var(--bg-primary)]"
            >
              {home.contactCta}
            </a>
            <Link
              href={`/${lang}/projects`}
              className="inline-flex px-6 py-2.5 justify-center items-center rounded-full border border-[var(--border-primary)] hover:opacity-90 transition-opacity text-sm font-bold leading-5 text-[var(--text-primary)]"
            >
              {home.viewProjects}
            </Link>
          </div>
        </div>

        {/* Bio + avatar */}
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-10 p-4 w-full">
          {/* Text content */}
          <div className="flex flex-col items-start gap-4 flex-1">
            <h2 className="sr-only">{home.aboutHeading}</h2>
            <div className="flex flex-col text-[14px] gap-4 w-full md:text-base leading-6 text-[var(--text-secondary)]">
              <p>
                {home.bio.intro.before}<strong className="font-bold text-[var(--text-primary)]">{home.bio.intro.brasko}</strong>{home.bio.intro.after}
              </p>
              <p>
                {home.bio.stack.before}<strong className="font-bold text-[var(--text-primary)]">{home.bio.stack.strong}</strong>{home.bio.stack.after}
              </p>
              <p>
                {home.bio.frontend}
              </p>
              <p>
                {home.bio.availability}
              </p>
            </div>

            {/* Social icons com react-icons */}
            <div className="flex items-center gap-4 flex-wrap pt-2">
              <a
                href="https://github.com/jglucian0"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/jgluciano/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="https://www.instagram.com/jgluciano_/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
              >
                <FaInstagram size={24} />
              </a>

              <a
                href="https://wa.me/5543996142131"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:scale-110"
              >
                <FaWhatsapp size={24} />
              </a>
            </div>
          </div>

          {/* Avatar */}
          <div className="flex items-start px-6 flex-shrink-0">
            <div
              className="flex w-[224px] h-[224px] justify-center items-center rounded-full mt-[30px] overflow-hidden flex-shrink-0"
              style={{
                boxShadow: "0 0 0 2px rgba(55, 115, 98), 0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)",
              }}
            >
              <Image
                src={avatar_img}
                alt={home.avatarAlt}
                sizes="224px"
                priority
                className="w-[224px] h-[224px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>



      <div className="flex justify-center items-start gap-8 mt-12 w-full">
        <section className="flex flex-col items-center gap-1 flex-1 border-x border-[var(--border-primary)] pb-4">
          <div className="w-full px-4 pb-4 pt-3">
            <h2 className="sr-only">{home.skillsHeading}</h2>
            <div className="flex flex-col gap-7 ">
              {skills.map((skillGroup) => (
                <div key={skillGroup.key} className="flex flex-col gap-3">
                  <h3 className="text-[15px] font-bold text-[var(--text-primary)] tracking-wide">
                    {skillGroup.category}
                  </h3>
                  {skillGroup.items.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {skillGroup.items.map((item, i) => (
                        <div
                          key={i}
                          title={item.name}
                          className="flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-xl bg-[#161b22] border border-[#1E2939] hover:border-[#99A1AF] hover:scale-105 transition-all duration-200 cursor-pointer"
                        >
                          <item.icon size={24} color={item.color} aria-hidden="true" />
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {skillGroup.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-8 mt-12 w-full">

        {/* Projetos Recentes */}
        <section className="flex flex-col items-center gap-1 w-full lg:flex-1 border-x border-[var(--border-primary)] bg-[var(--bg-primary)] h-full">
          <div className="flex items-center w-full px-4 md:px-6 py-3 border-b border-[var(--border-primary)]">
            <h2 className="text-lg font-bold leading-7 flex-1 text-[var(--text-primary)] uppercase tracking-wide">
              {home.recentProjects}
            </h2>
          </div>
          <div className="p-4 md:p-6 w-full">
            <ul className="space-y-4">
              {projects.map((project) => (
                <li key={project.name} className="group border border-transparent hover:border-[var(--border-primary)] hover:bg-[var(--bg-card)] p-3 -mx-3 rounded-xl transition-all duration-200">
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
                    <div className="flex items-center gap-2">
                      <VscFolder
                        className="text-[var(--text-primary)] transition-colors shrink-0"
                        size={18}
                      />
                      <span className="text-[var(--text-primary)] font-mono font-semibold group-hover:underline transition-colors block text-sm md:text-base">
                        {project.name}
                      </span>
                    </div>
                    <span className="block text-xs md:text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {project.description}
                    </span>
                    <span className="block text-xs text-[var(--text-dim)] mt-1.5 leading-relaxed">
                      <span className="font-semibold text-[var(--text-muted)]">{dict.projects.stack} </span>
                      {project.techs}
                    </span>
                    {project.productLabel && (
                      <span className="block mt-1.5 text-xs md:text-sm font-semibold text-[var(--accent)]">
                        {home.viewProduct} {project.productLabel}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>



        {/* Experience Timeline */}
        <section className="flex flex-col items-center gap-1 w-full lg:flex-1 border-x border-[var(--border-primary)] pb-3 bg-[var(--bg-primary)] h-full">
          <div className="flex items-center w-full px-4 md:px-6 py-3 border-b border-[var(--border-primary)]">
            <h2 className="text-lg font-bold leading-7 flex-1 text-[var(--text-primary)] uppercase tracking-wide">
              {home.experiences}
            </h2>
          </div>

          <div className="w-full px-4 md:px-6 pt-6">
            <div className="relative pl-[28px] sm:pl-[48px] w-full">

              <div className="absolute left-[11px] sm:left-[23px] top-2 h-[calc(100%-2rem)] w-[2px] bg-[var(--border-secondary)]" aria-hidden="true" />

              <div className="w-full">
                {experience.map((exp, idx) => (
                  <ExperienceCard key={exp.company} item={exp} labels={dict.experienceCard} defaultOpen={idx === 0} />
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>

      <ContactCta dict={dict.contact} />
    </div>
  );
}
