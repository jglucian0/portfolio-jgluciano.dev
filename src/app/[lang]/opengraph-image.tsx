import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const alt = "João Gabriel Luciano — Backend Developer";

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { site } = getDictionary(isLocale(lang) ? lang : DEFAULT_LOCALE);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#121212", color: "#f3f4f6" }}>
        <div style={{ display: "flex", fontSize: 68 }}>{SITE.name}</div>
        <div style={{ display: "flex", fontSize: 42, marginTop: 24, color: "#3f9682" }}>
          {site.ogTagline}
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 48, color: "#99a1af" }}>
          {site.ogAvailability}
        </div>
      </div>
    ),
    size
  );
}
