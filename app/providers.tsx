"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { UIProvider } from "./contexts/UIContext";
import ModalsHost from "./components/ui/ModalsHost";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <UIProvider>
        {children}
        <ModalsHost />
      </UIProvider>
    </AuthProvider>
  );
}
