import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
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

type Skill = { name: string; href: string };
type Single = Skill & { author: string };
type Kit = { name: string; author: string; repo: string; skills: Skill[] };

const inRepo = (repo: string, names: string[], prefix = ""): Skill[] =>
  names.map((name) => ({
    name,
    href: `https://github.com/${repo}/tree/main/${prefix}${name}`,
  }));

const singles: Single[] = [
  {
    name: "isometric-technical-drawing",
    author: "Smintfy",
    href: "https://github.com/Smintfy/skills",
  },
  {
    name: "diagram-design",
    author: "cathrynlavery",
    href: "https://github.com/cathrynlavery/diagram-design",
  },
];

const kits: Kit[] = [
  {
    name: "craft",
    author: "diego3g",
    repo: "https://github.com/diego3g/craft",
    skills: inRepo(
      "diego3g/craft",
      [
        "craft",
        "craft-critique",
        "craft-explore",
        "craft-setup",
        "craft-states",
        "craft-sync",
        "craft-system",
        "using-craft",
      ],
      "skills/",
    ),
  },
  {
    name: "cloudflare",
    author: "cloudflare",
    repo: "https://github.com/cloudflare/skills",
    skills: inRepo(
      "cloudflare/skills",
      [
        "agents-sdk",
        "artifacts",
        "basin",
        "cf-cli",
        "cloudflare",
        "cloudflare-app-bootstrap",
        "cloudflare-email-service",
        "cloudflare-one",
        "cloudflare-one-migrations",
        "durable-objects",
        "flagship",
        "frameworks-on-cloudflare",
        "gateway-workers",
        "k2",
        "nextjs-on-cloudflare",
        "programmable-flow-protection",
        "sandbox-migrate-to-next",
        "sandbox-next",
        "sandbox-stable",
        "turnstile-spin",
        "web-perf",
        "workers-best-practices",
        "workers-development",
        "workers-profiling",
        "wrangler",
      ],
      "skills/",
    ),
  },
  {
    name: "devroot",
    author: "huntie",
    repo: "https://github.com/huntie/devroot-skills",
    skills: inRepo("huntie/devroot-skills", [
      "autopilot",
      "commit-msg",
      "handoff",
      "land-stack",
      "plan",
      "recall",
      "reflect",
      "review-3p-skill",
      "setup-vault",
      "submit",
      "submit-stack",
      "test-plan",
      "trace-flow",
      "update-devroot",
    ]),
  },
  {
    name: "principle",
    author: "huntie",
    repo: "https://github.com/huntie/skills-pstack-vendored",
    skills: [
      ...[
        "boundary-discipline",
        "encode-lessons-in-structure",
        "fix-root-causes",
        "laziness-protocol",
        "make-operations-idempotent",
        "minimize-reader-load",
        "never-block-on-the-human",
        "outcome-oriented-execution",
        "redesign-from-first-principles",
        "sequence-verifiable-units",
        "subtract-before-you-add",
      ].map((name) => ({
        name,
        href: `https://github.com/huntie/skills-pstack-vendored/tree/main/principle-${name}`,
      })),
      // Esta é a única principle que mora no outro repositório.
      {
        name: "minimal-comments",
        href: "https://github.com/huntie/devroot-skills/tree/main/principle-minimal-comments",
      },
    ].sort((a, b) => a.name.localeCompare(b.name)),
  },
];

const ROW = "h-auto min-h-8 w-full py-1.5 text-left font-normal";

function External({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-fit underline underline-offset-4 wrap-anywhere"
    >
      {children}
    </Link>
  );
}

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
          {singles.map(({ name, author, href }) => (
            <li key={name}>
              <Button
                className={`${ROW} justify-between gap-4 whitespace-normal hover:bg-background`}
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
        <Accordion multiple className="flex max-w-none flex-col gap-2 border-0">
          {kits.map((kit) => (
            <AccordionItem key={kit.name} value={kit.name} className="border-0">
              <AccordionHeader>
                <AccordionTrigger
                  className={`${ROW} flex gap-2 border border-(--ui-input) px-3 [--ui-icon-size:0.875rem]`}
                >
                  <span className="min-w-0 flex-1">{kit.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {kit.author} · {kit.skills.length}
                  </span>
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel className="ml-3 border-l border-(--ui-input) pl-3">
                <ul className="flex flex-col gap-2 pt-3 text-foreground">
                  {kit.skills.map((skill) => (
                    <li key={skill.name}>
                      <External href={skill.href}>{skill.name}</External>
                    </li>
                  ))}
                  <li className="text-xs text-muted-foreground">
                    <External href={kit.repo}>ver repositório</External>
                  </li>
                </ul>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </main>
  );
}
