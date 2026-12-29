import { Button } from "@ui-sdk/react/button";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { HomeLink } from "@/components/home-link";
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "../json-ld";

const DESCRIPTION = "Skills de agente que Gusttavo Castro usa.";

export const metadata: Metadata = pageMetadata({
  title: "Skills",
  description: DESCRIPTION,
  path: "/skills",
});

type Skill = { name: string; author: string; href: string };

const huntie = (repo: string, name: string): Skill => ({
  name,
  author: "huntie",
  href: `https://github.com/huntie/${repo}/tree/main/${name}`,
});

const core = (name: string) => huntie("devroot-skills", name);
const principle = (name: string) =>
  huntie("skills-pstack-vendored", `principle-${name}`);

const skills: Skill[] = [
  {
    name: "isometric-technical-drawing",
    author: "Smintfy",
    href: "https://github.com/Smintfy/skills",
  },
  {
    name: "craft",
    author: "diego3g",
    href: "https://github.com/diego3g/craft",
  },
  {
    name: "diagram-design",
    author: "cathrynlavery",
    href: "https://github.com/cathrynlavery/diagram-design",
  },
  {
    name: "cloudflare",
    author: "cloudflare",
    href: "https://github.com/cloudflare/skills",
  },
  core("autopilot"),
  core("commit-msg"),
  core("handoff"),
  core("land-stack"),
  core("plan"),
  principle("boundary-discipline"),
  principle("encode-lessons-in-structure"),
  principle("fix-root-causes"),
  principle("laziness-protocol"),
  principle("make-operations-idempotent"),
  core("principle-minimal-comments"),
  principle("minimize-reader-load"),
  principle("never-block-on-the-human"),
  principle("outcome-oriented-execution"),
  principle("redesign-from-first-principles"),
  principle("sequence-verifiable-units"),
  principle("subtract-before-you-add"),
  core("recall"),
  core("reflect"),
  core("review-3p-skill"),
  core("setup-vault"),
  core("submit"),
  core("submit-stack"),
  core("test-plan"),
  core("trace-flow"),
  core("update-devroot"),
];

export default function SkillsPage() {
  return (
    <main className="mx-auto mt-25 flex w-full max-w-120 flex-col gap-9 px-4 font-sans md:px-0">
      <PageJsonLd
        name="Skills"
        path="/skills"
        entity={{
          "@type": "CollectionPage",
          name: "Skills",
          description: DESCRIPTION,
        }}
      />
      <HomeLink />
      <div className="flex flex-col gap-2">
        <h1 className="text-xs font-medium uppercase tracking-[0.03em] text-foreground">
          Skills
        </h1>
        <ul className="flex flex-col gap-2">
          {skills.map(({ name, author, href }) => (
            <li key={name}>
              <Button
                className="h-auto min-h-8 w-full justify-between gap-4 whitespace-normal py-1.5 text-left font-normal hover:bg-background"
                render={
                  <Link href={href} target="_blank" rel="noopener noreferrer" />
                }
              >
                <span className="min-w-0 wrap-anywhere">{name}</span>
                <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                  {/* inline-block não herda o sublinhado do link */}
                  <span>
                    <span className="inline-block">{author}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
