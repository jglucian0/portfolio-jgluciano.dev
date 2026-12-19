import type { Locale } from "@/i18n/config";

// small inline SVG flags (emoji flags don't render on Windows)
const FLAGS: Record<Locale, React.ReactNode> = {
  pt: (
    <>
      <rect width="20" height="14" fill="#009c3b" />
      <path d="M10 1.8 18 7l-8 5.2L2 7z" fill="#ffdf00" />
      <circle cx="10" cy="7" r="3" fill="#002776" />
    </>
  ),
  en: (
    <>
      <rect width="20" height="14" fill="#fff" />
      {[0, 2, 4, 6].map((i) => (
        <rect key={i} y={i * 2} width="20" height="2" fill="#b22234" />
      ))}
      <rect width="9" height="8" fill="#3c3b6e" />
    </>
  ),
  es: (
    <>
      <rect width="20" height="14" fill="#c60b1e" />
      <rect y="3.5" width="20" height="7" fill="#ffc400" />
    </>
  ),
};

export function Flag({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 14"
      width="20"
      height="14"
      aria-hidden="true"
      className={`rounded-[2px] shrink-0 ${className ?? ""}`}
    >
      {FLAGS[locale]}
    </svg>
  );
}
