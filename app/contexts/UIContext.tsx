"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type NomeModal = "login" | "tipoCadastro" | "doacao" | "perfil" | "loja";

interface UIContextValor {
  modal: NomeModal | null;
  abrir: (nome: NomeModal) => void;
  fechar: () => void;
}

const UIContext = createContext<UIContextValor | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<NomeModal | null>(null);
  const abrir = useCallback((nome: NomeModal) => setModal(nome), []);
  const fechar = useCallback(() => setModal(null), []);
  const valor = useMemo(() => ({ modal, abrir, fechar }), [modal, abrir, fechar]);
  return <UIContext.Provider value={valor}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValor {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useUI deve ser usado dentro de <UIProvider>.");
  }
  return ctx;
}
