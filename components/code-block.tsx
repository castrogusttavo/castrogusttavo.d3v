"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  Copy01Icon,
  Tick02Icon,
} from "@hugeicons-pro/core-stroke-sharp";
import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const feedback = {
  idle: { icon: Copy01Icon, message: "" },
  copied: { icon: Tick02Icon, message: "Código copiado" },
  failed: { icon: Cancel01Icon, message: "Não foi possível copiar" },
};

function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [status, setStatus] = useState<keyof typeof feedback>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timeout = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div
      className={cn(
        "flex min-w-0 items-start gap-2 border border-(--ui-input) p-1",
        className,
      )}
    >
      <pre className="min-w-0 flex-1 overflow-x-auto px-2 py-1.5 font-mono text-[length:var(--ui-font-size)] leading-5">
        <code className="bg-transparent">{code}</code>
      </pre>
      <Button
        aria-label="Copiar código"
        className="size-8 shrink-0 px-0"
        onClick={copy}
      >
        <HugeiconsIcon icon={feedback[status].icon} size={16} aria-hidden />
      </Button>
      <output className="sr-only">{feedback[status].message}</output>
    </div>
  );
}

export { CodeBlock };
