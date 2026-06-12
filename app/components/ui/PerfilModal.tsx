"use client";

import Modal from "./Modal";
import { useAuth } from "@/app/contexts/AuthContext";

interface Props {
  aberto: boolean;
  aoFechar: () => void;
}

function iniciais(nome: string): string {
  const p = nome.trim().split(/\s+/);
  return ((p[0]?.[0] ?? "") + (p[1]?.[0] ?? "")).toUpperCase();
}

export default function PerfilModal({ aberto, aoFechar }: Props) {
  const { usuario, logout } = useAuth();

  return (
    <Modal aberto={aberto} aoFechar={aoFechar}>
      {usuario ? (
        <div className="perfil-modal">
          <div className="perfil-modal__avatar">{iniciais(usuario.nome)}</div>
          <h2 className="perfil-modal__nome">{usuario.nome}</h2>
          {usuario.tipo === "doador" ? (
            <span className="selo selo--pontos">
              {usuario.pontos.toLocaleString("pt-BR")} pts
            </span>
          ) : (
            <span className="selo selo--pontos">Empresa parceira</span>
          )}
          <button
            type="button"
            className="btn-sair"
            onClick={() => {
              logout();
              aoFechar();
            }}
          >
            Sair da conta
          </button>
        </div>
      ) : (
        <p className="modal-sub">Nenhuma conta conectada.</p>
      )}
    </Modal>
  );
}
