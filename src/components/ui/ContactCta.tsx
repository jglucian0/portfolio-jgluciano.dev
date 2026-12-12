const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jgluciano/" },
  { label: "GitHub", href: "https://github.com/jglucian0" },
  { label: "E-mail", href: "mailto:contato@jgluciano.dev" },
  { label: "Brasko", href: "https://usebrasko.com.br" },
  { label: "Portfólio", href: "https://www.jgluciano.dev/" }
];

export function ContactCta() {
  return (
    <section id="contato" className="flex flex-col items-start gap-4 w-full mt-12 mb-12 px-4 md:px-6 py-6 border-x border-[var(--border-primary)] scroll-mt-4">
      <p className="text-base leading-6 text-[var(--text-secondary)]">
        Vamos conversar sobre a sua vaga ou projeto de backend?
        <br />
        Respondo pelo LinkedIn e pelo GitHub — e você pode ver meu trabalho em produção na Brasko.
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
