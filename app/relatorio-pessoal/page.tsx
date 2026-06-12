"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SubHeader from "@/app/components/SubHeader";
import { useAuth } from "@/app/contexts/AuthContext";
import { useUI } from "@/app/contexts/UIContext";
import type { DoacaoDTO, PerfilDoador } from "@/lib/sistema/tipos";

const MESES = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

function formatarData(iso: string): { dia: string; mes: string } {
  const d = new Date(iso);
  const dia = String(d.getDate()).padStart(2, "0");
  const m = MESES[d.getMonth()] ?? "";
  return { dia, mes: m.charAt(0).toUpperCase() + m.slice(1) };
}

function causaFavorita(historico: DoacaoDTO[]): string {
  if (historico.length === 0) return "—";
  const contagem = new Map<string, number>();
  for (const d of historico) {
    contagem.set(d.causa, (contagem.get(d.causa) ?? 0) + 1);
  }
  return [...contagem.entries()].sort((a, b) => b[1] - a[1])[0][0];
}

function iniciais(nome: string): string {
  const p = nome.trim().split(/\s+/);
  return ((p[0]?.[0] ?? "") + (p[1]?.[0] ?? "")).toUpperCase();
}

function primeiroNome(nome: string): string {
  return nome.trim().split(/\s+/)[0] ?? nome;
}

export default function RelatorioPessoal() {
  const { usuario, carregado } = useAuth();
  const { abrir } = useUI();
  const inicial = usuario && usuario.tipo === "doador" ? usuario : null;
  const [perfil, setPerfil] = useState<PerfilDoador | null>(inicial);

  useEffect(() => {
    if (!usuario || usuario.tipo !== "doador") {
      setPerfil(null);
      return;
    }
    setPerfil(usuario);
    let vivo = true;
    fetch(`/api/perfil?email=${encodeURIComponent(usuario.email)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (vivo && d && d.tipo === "doador") setPerfil(d as PerfilDoador);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [usuario]);

  // Aguardando leitura do localStorage — evita piscar a tela de login.
  if (!carregado) {
    return (
      <>
        <SubHeader />
        <main
          className="container coluna-estreita"
          style={{ padding: "60px 0" }}
        />
      </>
    );
  }

  if (!usuario) {
    return (
      <>
        <SubHeader />
        <main className="container coluna-estreita">
          <div className="historico-vazio" style={{ marginTop: "48px" }}>
            <h3 style={{ marginBottom: "8px" }}>Entre para ver seu impacto</h3>
            <p style={{ marginBottom: "20px" }}>
              Faça login para acompanhar seu histórico de doações e pontos.
            </p>
            <button
              type="button"
              className="btn btn--primario"
              onClick={() => abrir("login")}
            >
              Fazer login
            </button>
          </div>
        </main>
      </>
    );
  }

  if (!perfil) {
    return (
      <>
        <SubHeader />
        <main className="container coluna-estreita">
          <div className="historico-vazio" style={{ marginTop: "48px" }}>
            <h3 style={{ marginBottom: "8px" }}>Relatório de doador</h3>
            <p style={{ marginBottom: "20px" }}>
              Este relatório está disponível para contas de doador.
            </p>
            <Link className="btn btn--primario" href="/">
              Voltar ao início
            </Link>
          </div>
        </main>
      </>
    );
  }

  const favorita = causaFavorita(perfil.historico);

  return (
    <>
      <SubHeader />
      <main className="container coluna-estreita">
        <div className="perfil-topo">
          <div className="avatar-grande">{iniciais(perfil.nome)}</div>
          <h1 className="pagina-titulo">
            Impacto de {primeiroNome(perfil.nome)}
          </h1>
          <p className="pagina-sub">
            Obrigado por fazer a diferença. Veja o histórico da sua
            generosidade.
          </p>
        </div>

        <div className="cartao faixa-metricas">
          <div className="metrica-bloco">
            <span className="metrica-bloco__num">
              {perfil.historico.length}
            </span>
            <span className="metrica-bloco__rotulo">
              Doações
              <br />
              realizadas
            </span>
          </div>
          <div className="metrica-bloco">
            <span className="metrica-bloco__num">
              {perfil.pontos.toLocaleString("pt-BR")}
            </span>
            <span className="metrica-bloco__rotulo">
              Pontos
              <br />
              acumulados
            </span>
          </div>
          <div className="metrica-bloco">
            <span className="metrica-bloco__num metrica-bloco__num--texto">
              {favorita}
            </span>
            <span className="metrica-bloco__rotulo">
              Causa
              <br />
              favorita
            </span>
          </div>
        </div>

        <h2 className="titulo-secao" style={{ marginTop: "40px" }}>
          Seu histórico
        </h2>

        {perfil.historico.length === 0 ? (
          <div className="historico-vazio">
            <p style={{ marginBottom: "20px" }}>
              Você ainda não fez doações. Que tal começar agora?
            </p>
            <button
              type="button"
              className="btn btn--primario"
              onClick={() => abrir("doacao")}
            >
              Fazer doação
            </button>
          </div>
        ) : (
          <>
            <div className="historico">
              {perfil.historico.map((d, i) => {
                const { dia, mes } = formatarData(d.data);
                return (
                  <div className="historico__item" key={i}>
                    <div className="historico__data">
                      <span className="dia">{dia}</span>
                      <span className="mes">{mes}</span>
                    </div>
                    <div className="historico__corpo">
                      <h4>{d.causa}</h4>
                      <div className="historico__tags">
                        <span className="selo selo--pontos">
                          +{d.pontos.toLocaleString("pt-BR")} pts
                        </span>
                        <span className="selo selo--vidas">
                          R$ {d.valor.toLocaleString("pt-BR")}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              className="btn btn--primario btn--bloco"
              onClick={() => abrir("doacao")}
            >
              Fazer nova doação
            </button>
          </>
        )}
      </main>
    </>
  );
}
