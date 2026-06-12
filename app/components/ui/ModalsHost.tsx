"use client";

import { useUI } from "@/app/contexts/UIContext";
import LoginModal from "./LoginModal";
import TipoCadastroModal from "./TipoCadastroModal";
import DoacaoModal from "./DoacaoModal";
import PerfilModal from "./PerfilModal";
import LojaModal from "./LojaModal";

/** Monta todos os modais uma única vez; o UIContext decide qual abrir. */
export default function ModalsHost() {
  const { modal, fechar } = useUI();
  return (
    <>
      <LoginModal aberto={modal === "login"} aoFechar={fechar} />
      <TipoCadastroModal aberto={modal === "tipoCadastro"} aoFechar={fechar} />
      <DoacaoModal aberto={modal === "doacao"} aoFechar={fechar} />
      <PerfilModal aberto={modal === "perfil"} aoFechar={fechar} />
      <LojaModal aberto={modal === "loja"} aoFechar={fechar} />
    </>
  );
}
