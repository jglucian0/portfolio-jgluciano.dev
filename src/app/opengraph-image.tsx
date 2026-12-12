import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#121212", color: "#f3f4f6" }}>
        <div style={{ display: "flex", fontSize: 68 }}>{SITE.name}</div>
        <div style={{ display: "flex", fontSize: 42, marginTop: 24, color: "#3f9682" }}>
          Desenvolvedor Backend — Node.js, Java &amp; TypeScript
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 48, color: "#99a1af" }}>
          Disponível para vagas backend e projetos freelance
        </div>
      </div>
    ),
    size
  );
}
