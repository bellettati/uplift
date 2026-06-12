"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import SubHeader from "@/app/components/SubHeader";
import { useAuth } from "@/app/contexts/AuthContext";

export default function CadastroEmpresa() {
  const router = useRouter();
  const { login } = useAuth();

  const [razaoSocial, setRazaoSocial] = useState("");
  const [nomeFantasia, setNomeFantasia] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [termos, setTermos] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function cadastrar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      const resp = await fetch("/api/cadastro/empresa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ razaoSocial, nomeFantasia, cnpj, email, senha }),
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
            <h2>Seja uma parceira</h2>
            <p>Fortaleça sua marca recompensando quem transforma o mundo.</p>
          </div>

          <div className="aviso">
            <b>💡 Importante:</b> a configuração das recompensas e de quantos
            UPLift Points cada bônus vai custar é feita no seu painel de
            controle <b>após</b> a conclusão do cadastro.
          </div>

          <form onSubmit={cadastrar}>
            {erro && <div className="form-erro">{erro}</div>}

            <div className="campo">
              <label htmlFor="razao">Razão social</label>
              <input
                id="razao"
                type="text"
                placeholder="Razão social da sua empresa"
                value={razaoSocial}
                onChange={(e) => setRazaoSocial(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="fantasia">Nome fantasia</label>
              <input
                id="fantasia"
                type="text"
                placeholder="Como os clientes te conhecem"
                value={nomeFantasia}
                onChange={(e) => setNomeFantasia(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="cnpj">CNPJ</label>
              <input
                id="cnpj"
                type="text"
                placeholder="00.000.000/0000-00"
                value={cnpj}
                onChange={(e) => setCnpj(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="email-emp">E-mail corporativo</label>
              <input
                id="email-emp"
                type="email"
                placeholder="contato@suaempresa.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="senha-emp">Senha de acesso</label>
              <input
                id="senha-emp"
                type="password"
                placeholder="Crie uma senha forte"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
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
                Eu concordo com os <a href="#">Termos de Parceria</a> e declaro
                que sou representante legal da empresa.
              </span>
            </label>

            <button
              type="submit"
              className="btn btn--primario btn--bloco"
              disabled={enviando}
            >
              {enviando ? "Criando conta…" : "Criar conta empresarial"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
