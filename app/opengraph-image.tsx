import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "Gusttavo Castro — Engenheiro Backend";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
        padding: 96,
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      <div style={{ fontSize: 88, fontWeight: 600 }}>{SITE_NAME}</div>
      <div style={{ fontSize: 40, color: "#a3a3a3" }}>
        Engenheiro backend · SaaS, dados, APIs e IA
      </div>
      <div style={{ fontSize: 32, color: "#737373" }}>
        castrogusttavo.com.br
      </div>
    </div>,
    size,
  );
}
