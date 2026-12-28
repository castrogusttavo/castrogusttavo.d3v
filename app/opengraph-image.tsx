import { ogImage } from "@/lib/og";
import { SITE_NAME, SITE_TITLE } from "@/lib/site";

export { contentType, size } from "@/lib/og";
export const alt = SITE_TITLE;

export default function OpengraphImage() {
  return ogImage({
    title: SITE_NAME,
    subtitle: "Engenheiro backend · SaaS, dados, APIs e IA",
    footer: "castrogusttavo.com.br",
  });
}
