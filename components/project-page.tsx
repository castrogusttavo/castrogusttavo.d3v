import { Button } from "@ui-sdk/react/button";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { HomeLink } from "@/components/home-link";
import { Tag } from "@/components/tag";
import { cn } from "@/lib/utils";

function ProjectPage({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-240 mx-auto w-full mt-25 px-4 flex flex-col gap-18 font-sans">
      <HomeLink />
      <div className="space-y-9">{children}</div>
    </div>
  );
}

function ProjectHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("w-full flex items-center justify-between", className)}
      {...props}
    />
  );
}

function ProjectTitle({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={cn("text-2xl font-medium", className)} {...props} />;
}

function ProjectLead({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function ProjectAction({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Button
      render={<Link href={href} target="_blank" rel="noopener noreferrer" />}
      className="no-underline"
    >
      {children}
    </Button>
  );
}

function ProjectSection({
  label,
  children,
}: {
  label: string;
  children?: ReactNode;
}) {
  return (
    <div className="mt-16 grid gap-[16px,32px] grid-cols-[160px_minmax(0,1fr)]">
      <Tag tag={label} />
      {children}
    </div>
  );
}

function Prose({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "text-wrap grid gap-5 max-w-[68ch] text-base leading-7",
        className,
      )}
      {...props}
    />
  );
}

function FeatureGrid({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("grid grid-cols-2 gap-8", className)} {...props} />;
}

function Feature(props: ComponentProps<"div">) {
  return <div {...props} />;
}

function FeatureTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("font-medium", className)} {...props} />;
}

function FeatureDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-muted-foreground", className)} {...props} />;
}

function FeatureList({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "mt-2 list-disc space-y-1 pl-4 text-sm text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function StepList({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      className={cn(
        "list-decimal space-y-2 pl-5 marker:text-muted-foreground *:pl-3",
        className,
      )}
      {...props}
    />
  );
}

function Step(props: ComponentProps<"li">) {
  return <li {...props} />;
}

function DetailList({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("space-y-2.5", className)} {...props} />;
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-sm">
      <span className="w-16 text-muted-foreground">{label}</span>
      <span>{children}</span>
    </div>
  );
}

function LinkList({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex-wrap *:text-blue-300 *:hover:text-blue-200 *:text-sm *:no-underline",
        className,
      )}
      {...props}
    />
  );
}

function ExternalLink(props: ComponentProps<typeof Link>) {
  return <Link target="_blank" rel="noopener noreferrer" {...props} />;
}

export {
  Detail,
  DetailList,
  ExternalLink,
  Feature,
  FeatureDescription,
  FeatureGrid,
  FeatureList,
  FeatureTitle,
  LinkList,
  ProjectAction,
  ProjectHeader,
  ProjectLead,
  ProjectPage,
  ProjectSection,
  ProjectTitle,
  Prose,
  Step,
  StepList,
};
