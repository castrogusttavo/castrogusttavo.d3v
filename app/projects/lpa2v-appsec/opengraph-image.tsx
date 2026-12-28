import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "LPA2v-AppSec: Triagem de achados de SAST, SCA e DAST";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: "Projeto",
    title: "LPA2v-AppSec",
    subtitle: "Triagem de achados de SAST, SCA e DAST",
  });
}
