import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "Adaptworks: Plataforma de treinamentos SAFe";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: "Case",
    title: "Adaptworks",
    subtitle: "Plataforma de treinamentos SAFe",
  });
}
