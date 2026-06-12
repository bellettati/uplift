"use client";

import { useState, type FormEvent } from "react";
import Modal from "./Modal";
import { useAuth } from "@/app/contexts/AuthContext";
import { useUI } from "@/app/contexts/UIContext";

interface Props {
  aberto: boolean;
  aoFechar: () => void;
}

export default function LoginModal({ aberto, aoFechar }: Props) {
  const { login } = useAuth();
  const { abrir } = useUI();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      const resp = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });
      const dados = await resp.json();
      if (!resp.ok) {
        setErro(dados.erro ?? "Não foi possível entrar.");
        return;
      }
      login(dados);
      setEmail("");
      setSenha("");
      aoFechar();
    } catch {
      setErro("Falha de conexão. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Modal aberto={aberto} aoFechar={aoFechar}>
      <h2 className="modal-titulo">Bem-vindo de volta!</h2>
      <p className="modal-sub">
        Acesse sua conta para continuar impactando o mundo.
      </p>

      <form onSubmit={entrar}>
        {erro && <div className="form-erro">{erro}</div>}
        <div className="campo">
          <label htmlFor="login-email">E-mail</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="felipe@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="login-senha">Senha</label>
          <input
            id="login-senha"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn--primario btn--bloco"
          disabled={enviando}
        >
          {enviando ? "Entrando…" : "Entrar"}
        </button>
      </form>

      <p className="modal-rodape">
        Conta de demonstração: <b>felipe@email.com</b> / <b>senha123</b>
      </p>
      <p className="modal-rodape">
        Não tem uma conta?{" "}
        <a
          className="elo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            abrir("tipoCadastro");
          }}
        >
          Cadastre-se
        </a>
      </p>
    </Modal>
  );
}
