import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "Steel: ServiceDesk, CRM e WhatsApp com IA";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: "Case · Stratus",
    title: "Steel",
    subtitle: "ServiceDesk, CRM e WhatsApp com IA",
  });
}
