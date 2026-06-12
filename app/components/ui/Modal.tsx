"use client";

import { useEffect, type ReactNode } from "react";

interface ModalProps {
  aberto: boolean;
  aoFechar: () => void;
  children: ReactNode;
}

export default function Modal({ aberto, aoFechar, children }: ModalProps) {
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") aoFechar();
    };
    document.addEventListener("keydown", aoTeclar);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = "";
    };
  }, [aberto, aoFechar]);

  return (
    <div
      className={`modal-overlay${aberto ? " aberto" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
      role="dialog"
      aria-modal="true"
      aria-hidden={!aberto}
    >
      <div className="modal-caixa">
        <button
          type="button"
          className="modal-fechar"
          onClick={aoFechar}
          aria-label="Fechar"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
