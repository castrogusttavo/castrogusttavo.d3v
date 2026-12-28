import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { isValidElement } from "react";
import { CodeBlock } from "@/components/code-block";
import { Highlight } from "@/components/highlight";

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 mb-4 text-lg font-medium text-foreground" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 mb-3 font-medium text-foreground" {...props} />
  ),
  p: (props) => <p className="my-4 leading-7" {...props} />,
  a: ({ href = "", ...props }) => (
    <Link href={href} className="link-underline text-foreground" {...props} />
  ),
  strong: (props) => (
    <strong className="font-medium text-foreground" {...props} />
  ),
  ul: (props) => (
    <ul className="my-4 list-disc space-y-2 pl-5 leading-7" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 list-decimal space-y-2 pl-5 leading-7" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l border-(--ui-input) pl-4 text-foreground"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-(--ui-border)" />,
  code: (props) => (
    <code
      className="border border-(--ui-border) px-1 py-0.5 font-mono text-[0.9em] text-foreground"
      {...props}
    />
  ),
  // Bloco cercado por ``` vira o `CodeBlock`, com botão de copiar.
  pre: ({ children }) => {
    const code = isValidElement<{ children?: string }>(children)
      ? (children.props.children ?? "")
      : "";
    return <CodeBlock code={code.trimEnd()} className="my-6 text-foreground" />;
  },
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border border-(--ui-border) px-3 py-2 text-left font-medium text-foreground"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border border-(--ui-border) px-3 py-2" {...props} />
  ),
  Highlight,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
