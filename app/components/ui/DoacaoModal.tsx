"use client";

import { useState, type FormEvent } from "react";
import Modal from "./Modal";
import { useAuth } from "@/app/contexts/AuthContext";
import { useUI } from "@/app/contexts/UIContext";

interface Props {
  aberto: boolean;
  aoFechar: () => void;
}

const CAUSAS = [
  "Água Limpa Para Todos",
  "Educação Sem Fronteiras",
  "Refúgio e Esperança",
  "Saúde e Nutrição Infantil",
];

export default function DoacaoModal({ aberto, aoFechar }: Props) {
  const { usuario, registrarDoacaoLocal } = useAuth();
  const { abrir } = useUI();
  const [causa, setCausa] = useState("");
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const numero = Number(valor);
  const pontos =
    Number.isFinite(numero) && numero > 0 ? Math.floor(numero * 10) : 0;
  const ehDoador = usuario?.tipo === "doador";

  async function doar(e: FormEvent) {
    e.preventDefault();
    if (!usuario) return;
    setErro("");
    setEnviando(true);
    try {
      const resp = await fetch("/api/doar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: usuario.email, valor: numero, causa }),
      });
      const dados = await resp.json();
      if (!resp.ok) {
        setErro(dados.erro ?? "Não foi possível concluir a doação.");
        return;
      }
      registrarDoacaoLocal({
        causa,
        valor: numero,
        pontos: dados.pontosGanhos,
        data: new Date().toISOString(),
      });
      setCausa("");
      setValor("");
      aoFechar();
    } catch {
      setErro("Falha de conexão. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Modal aberto={aberto} aoFechar={aoFechar}>
      <h2 className="modal-titulo">Faça sua doação</h2>

      {ehDoador ? (
        <>
          <p className="modal-sub">
            Escolha a causa e o valor para transformar vidas.
          </p>
          <form onSubmit={doar}>
            {erro && <div className="form-erro">{erro}</div>}
            <div className="campo">
              <label htmlFor="doacao-causa">Causa / instituição</label>
              <select
                id="doacao-causa"
                value={causa}
                onChange={(e) => setCausa(e.target.value)}
                required
              >
                <option value="" disabled>
                  Selecione um projeto…
                </option>
                {CAUSAS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="doacao-valor">Valor da doação (R$)</label>
              <input
                id="doacao-valor"
                type="number"
                min={5}
                step={1}
                placeholder="Ex: 50"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                required
              />
            </div>
            <div className="preview-pontos">
              <span>Pontos gerados</span>
              <strong>{pontos.toLocaleString("pt-BR")} pts</strong>
            </div>
            <button
              type="submit"
              className="btn btn--primario btn--bloco"
              disabled={enviando}
            >
              {enviando ? "Confirmando…" : "Confirmar doação"}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="modal-sub">
            Você precisa estar logado como doador para fazer uma doação.
          </p>
          <button
            type="button"
            className="btn btn--primario btn--bloco"
            onClick={() => abrir("login")}
          >
            Fazer login
          </button>
        </>
      )}
    </Modal>
  );
}
