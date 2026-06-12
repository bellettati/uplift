"use client";

import { useRouter } from "next/navigation";
import Modal from "./Modal";
import { useUI } from "@/app/contexts/UIContext";

interface Props {
  aberto: boolean;
  aoFechar: () => void;
}

export default function TipoCadastroModal({ aberto, aoFechar }: Props) {
  const router = useRouter();
  const { abrir } = useUI();

  function ir(rota: string) {
    aoFechar();
    router.push(rota);
  }

  return (
    <Modal aberto={aberto} aoFechar={aoFechar}>
      <h2 className="modal-titulo">Junte-se ao UPLift</h2>
      <p className="modal-sub">
        Como você deseja participar da nossa comunidade?
      </p>

      <div className="opcoes">
        <button type="button" className="opcao" onClick={() => ir("/cadastro-doador")}>
          <span className="opcao__icone" aria-hidden="true">
            👤
          </span>
          <span className="opcao__texto">
            <strong>Doador</strong>
            <span>Quero apoiar causas e acumular pontos</span>
          </span>
        </button>

        <button type="button" className="opcao" onClick={() => ir("/cadastro-empresa")}>
          <span className="opcao__icone" aria-hidden="true">
            🏢
          </span>
          <span className="opcao__texto">
            <strong>Empresa parceira</strong>
            <span>Quero oferecer recompensas e apoiar</span>
          </span>
        </button>
      </div>

      <p className="modal-rodape">
        Já tem uma conta?{" "}
        <a
          className="elo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            abrir("login");
          }}
        >
          Faça login
        </a>
      </p>
    </Modal>
  );
}
