import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "Nexo: Gestão de projetos para times e agentes de IA";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: "Projeto",
    title: "Nexo",
    subtitle: "Gestão de projetos para times e agentes de IA",
  });
}
