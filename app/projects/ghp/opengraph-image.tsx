import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "GHP: Templates no estilo PHP compilados para Go";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: "Projeto open-source",
    title: "GHP",
    subtitle: "Templates no estilo PHP compilados para Go",
  });
}
