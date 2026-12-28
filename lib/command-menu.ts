import { createDialogController } from "@ui-sdk/react/dialog";

/** Abre e fecha o command dialog de qualquer lugar do site. */
export const commandMenu = createDialogController<unknown, string>();
