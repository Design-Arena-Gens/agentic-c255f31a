"use client";

import { Toaster } from "sonner";

export function Providers() {
  return (
    <Toaster
      richColors
      position="top-right"
      theme="dark"
      toastOptions={{
        style: {
          background: "rgba(15, 23, 42, 0.9)",
          border: "1px solid rgba(148, 163, 184, 0.4)",
          backdropFilter: "blur(12px)",
        },
      }}
    />
  );
}
