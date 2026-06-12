"use client";

import Modal from "./Modal";

interface Props {
  aberto: boolean;
  aoFechar: () => void;
}

export default function LojaModal({ aberto, aoFechar }: Props) {
  return (
    <Modal aberto={aberto} aoFechar={aoFechar}>
      <div className="faixa-obra">🚧 EM CONSTRUÇÃO 🚧</div>
      <h2 className="modal-titulo">Loja em breve!</h2>
      <p className="modal-sub">
        Esta seção ainda está em construção. Continue acumulando seus pontos —
        avisaremos assim que novos resgates estiverem disponíveis.
      </p>
      <button
        type="button"
        className="btn btn--primario btn--bloco"
        onClick={aoFechar}
      >
        Entendi, vou juntar pontos
      </button>
    </Modal>
  );
}
