import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "Patagochi: O pato de borracha inteligente";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: "Projeto",
    title: "Patagochi",
    subtitle: "O pato de borracha inteligente",
  });
}
