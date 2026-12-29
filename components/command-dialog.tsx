"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Link06Icon,
  Mail02Icon,
  NewsIcon,
  NotepadTextIcon,
  Search01Icon,
  ToolsIcon,
  ZoomIcon,
} from "@hugeicons-pro/core-stroke-sharp";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ui-sdk/react/command";
import {
  createDialogController,
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import { toast } from "@ui-sdk/react/toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalDialog } from "@/components/cal-dialog";
import { ContactDialog } from "@/components/contact-dialog";
import { commandMenu } from "@/lib/command-menu";

const histories = [
  {
    value: "stratus",
    label: "Stratus",
    href: "/works/stratus",
  },
  {
    value: "adaptworks",
    label: "Adaptworks",
    href: "/works/adaptworks",
  },
];

export function CommandDialog() {
  const router = useRouter();
  const [contact] = useState(() => createDialogController());
  const [schedule] = useState(() => createDialogController());

  const general = [
    {
      value: "send-email",
      label: "Enviar email",
      icon: Mail02Icon,
      action: () => contact.open(),
    },
    {
      value: "schedule-meeting",
      label: "Agendar reunião",
      icon: ZoomIcon,
      action: () => schedule.open(),
    },
    {
      value: "copy-link",
      label: "Copiar link",
      icon: Link06Icon,
      action: async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast.success("Link copiado", { duration: 6000 });
        } catch {
          toast.error("Não consegui copiar o link", { duration: 6000 });
        }
      },
    },
    {
      value: "blog",
      label: "Blog",
      icon: NewsIcon,
      href: "/blog",
    },
    {
      value: "skills",
      label: "Skills",
      icon: ToolsIcon,
      href: "/skills",
    },
  ];

  useShortcut("mod+k", () => commandMenu.open(), {
    description: "Abrir busca",
  });

  return (
    <>
      <Dialog controller={commandMenu}>
        <DialogBackdrop />
        <DialogContent className="gap-0 p-0">
          <DialogTitle className="sr-only">Busca de comandos</DialogTitle>
          <Command
            className="w-full rounded-none border-0"
            onAction={() => commandMenu.close()}
          >
            <div data-slot="row">
              <HugeiconsIcon icon={Search01Icon} aria-hidden="true" />
              <CommandInput
                aria-label="Search commands"
                placeholder="Type a command or search..."
              />
            </div>
            <CommandEmpty>Sem resultados encontrados.</CommandEmpty>
            <CommandList>
              <CommandGroup>
                <CommandGroupLabel>Gerais</CommandGroupLabel>
                {general.map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={() =>
                      item.href ? router.push(item.href) : item.action?.()
                    }
                  >
                    <CommandItemIcon>
                      <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                    </CommandItemIcon>
                    <span>{item.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup>
                <CommandGroupLabel>Experiências</CommandGroupLabel>
                {histories.map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={() => router.push(item.href)}
                  >
                    <CommandItemIcon>
                      <HugeiconsIcon icon={NotepadTextIcon} />
                    </CommandItemIcon>
                    <span>{item.label}</span>
                    <CommandShortcut />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
      <ContactDialog controller={contact} />
      <CalDialog controller={schedule} />
    </>
  );
}
