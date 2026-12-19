import type { Dictionary } from "@/i18n/dictionaries";

export function ContactCta({ dict }: { dict: Dictionary["contact"] }) {
  const LINKS = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jgluciano/" },
    { label: "GitHub", href: "https://github.com/jglucian0" },
    { label: dict.email, href: "mailto:contato@jgluciano.dev" },
    { label: "Brasko", href: "https://usebrasko.com.br" },
    { label: dict.portfolio, href: "https://www.jgluciano.dev/" }
  ];

  return (
    <section id="contato" className="flex flex-col items-start gap-4 w-full mt-12 mb-12 px-4 md:px-6 py-6 border-x border-[var(--border-primary)] scroll-mt-4">
      <p className="text-base leading-6 text-[var(--text-secondary)]">
        {dict.lead1}
        <br />
        {dict.lead2}
      </p>
      <div className="flex flex-wrap gap-3">
        {LINKS.map((link, idx) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className={`inline-flex px-6 py-2.5 justify-center items-center rounded-full text-sm font-bold leading-5 transition-opacity hover:opacity-90 ${idx === 0
              ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-sm"
              : "border border-[var(--border-primary)] text-[var(--text-primary)]"
              }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
