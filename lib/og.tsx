import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A prévia de link de todas as páginas: rótulo, título, assunto e assinatura. */
export function ogImage({
  eyebrow,
  title,
  subtitle,
  footer = `${SITE_NAME} · castrogusttavo.com.br`,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  footer?: string;
}) {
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
      {eyebrow ? (
        <div style={{ fontSize: 28, color: "#737373" }}>{eyebrow}</div>
      ) : null}
      {/* Título longo diminui para caber em três linhas. */}
      <div style={{ fontSize: title.length > 40 ? 64 : 88, fontWeight: 600 }}>
        {title}
      </div>
      {subtitle ? (
        <div style={{ fontSize: 40, color: "#a3a3a3" }}>{subtitle}</div>
      ) : null}
      <div style={{ fontSize: 32, color: "#737373" }}>{footer}</div>
    </div>,
    size,
  );
}
