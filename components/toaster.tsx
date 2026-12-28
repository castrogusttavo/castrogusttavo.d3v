"use client";

import {
  Toast,
  ToastAction,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";
import { PixelLoader } from "@/components/pixel-loader";

/** Região única dos toasts do site. Para avisar, chame `toast()` de qualquer lugar. */
export function Toaster() {
  return (
    <ToastRegion side="bottom" align="end" pauseOnWindowBlur={false}>
      {() => (
        <Toast className="group">
          <PixelLoader className="hidden group-data-[type=loading]:grid" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction data-variant="solid" />
        </Toast>
      )}
    </ToastRegion>
  );
}
