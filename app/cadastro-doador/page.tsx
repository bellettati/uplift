"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import SubHeader from "@/app/components/SubHeader";
import { useAuth } from "@/app/contexts/AuthContext";

export default function CadastroDoador() {
  const router = useRouter();
  const { login } = useAuth();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [termos, setTermos] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function cadastrar(e: FormEvent) {
    e.preventDefault();
    setErro("");

    if (senha !== confirmar) {
      setErro("As senhas não coincidem.");
      return;
    }

    setEnviando(true);
    try {
      const resp = await fetch("/api/cadastro/doador", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, cpf, email, senha }),
      });
      const dados = await resp.json();
      if (!resp.ok) {
        setErro(dados.erro ?? "Não foi possível criar a conta.");
        return;
      }
      login(dados);
      router.push("/");
    } catch {
      setErro("Falha de conexão. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <SubHeader />
      <main className="container form-pagina">
        <div className="form-caixa">
          <div className="form-cabecalho">
            <h2>Crie sua conta</h2>
            <p>Junte-se à comunidade e comece a impactar o mundo hoje mesmo.</p>
          </div>

          <form onSubmit={cadastrar}>
            {erro && <div className="form-erro">{erro}</div>}

            <div className="campo">
              <label htmlFor="nome">Nome completo</label>
              <input
                id="nome"
                type="text"
                placeholder="Digite seu nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="cpf">CPF</label>
              <input
                id="cpf"
                type="text"
                placeholder="000.000.000-00"
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="senha">Senha</label>
              <input
                id="senha"
                type="password"
                placeholder="Crie uma senha forte"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="confirmar">Confirmar senha</label>
              <input
                id="confirmar"
                type="password"
                placeholder="Repita sua senha"
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
                required
              />
            </div>

            <label className="campo-checkbox">
              <input
                type="checkbox"
                checked={termos}
                onChange={(e) => setTermos(e.target.checked)}
                required
              />
              <span>
                Eu concordo com os <a href="#">Termos de Uso</a> e a{" "}
                <a href="#">Política de Privacidade</a>.
              </span>
            </label>

            <button
              type="submit"
              className="btn btn--primario btn--bloco"
              disabled={enviando}
            >
              {enviando ? "Criando conta…" : "Finalizar cadastro"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
