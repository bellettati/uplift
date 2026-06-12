"use client";

import Link from "next/link";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import { useAuth } from "./contexts/AuthContext";
import { useUI } from "./contexts/UIContext";
import type { DoacaoDTO } from "@/lib/sistema/tipos";

function causaFavorita(historico: DoacaoDTO[]): string {
  if (historico.length === 0) return "—";
  const contagem = new Map<string, number>();
  for (const d of historico) {
    contagem.set(d.causa, (contagem.get(d.causa) ?? 0) + 1);
  }
  return [...contagem.entries()].sort((a, b) => b[1] - a[1])[0][0];
}

function primeiraPalavra(texto: string): string {
  return texto.split(" ")[0];
}

const PATROCINADORES = [
  "✈️ VoeMais Air",
  "🎬 CineStream",
  "🍔 FoodFast",
  "🎓 UniEnsino",
  "🛍️ MegaShop",
];

export default function Home() {
  const { usuario } = useAuth();
  const { abrir } = useUI();

  // Narrowing de tipo: só doadores têm pontos/histórico.
  const doador = usuario && usuario.tipo === "doador" ? usuario : null;
  const ehDoador = doador !== null;

  return (
    <>
      <Header />

      <main>
        {/* ---------------------------------------------------------- Hero */}
        <section className="container hero">
          <div className="hero__texto">
            <span className="eyebrow">Doação que recompensa</span>
            <h1 className="hero__titulo">
              Pequenas ações,
              <br />
              <span>impactos gigantes</span>
            </h1>
            <p className="hero__desc">
              Conectamos sua generosidade a quem mais precisa. Doe, acumule
              pontos e acompanhe a diferença que você faz no mundo em tempo
              real.
            </p>
            <div className="hero__acoes">
              {ehDoador ? (
                <>
                  <button
                    type="button"
                    className="btn btn--primario"
                    onClick={() => abrir("doacao")}
                  >
                    Fazer doação
                  </button>
                  <Link className="btn btn--secundario" href="/relatorio-pessoal">
                    Relatório pessoal
                  </Link>
                </>
              ) : usuario ? (
                <>
                  <Link className="btn btn--primario" href="/relatorio-impacto">
                    Ver impacto
                  </Link>
                  <Link className="btn btn--secundario" href="/funcionamento">
                    Como funciona
                  </Link>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn--primario"
                    onClick={() => abrir("tipoCadastro")}
                  >
                    Quero fazer parte
                  </button>
                  <Link className="btn btn--secundario" href="/funcionamento">
                    Como funciona
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Painel de métricas */}
          <div className="cartao painel">
            {doador ? (
              <>
                <div className="painel__topo">
                  <span className="painel__titulo">Meu impacto pessoal</span>
                  <Link className="painel__link" href="/relatorio-pessoal">
                    Detalhes →
                  </Link>
                </div>
                <div className="metricas-coluna">
                  <div className="metrica">
                    <span className="metrica__num">{doador.historico.length}</span>
                    <span className="metrica__rotulo">
                      Doações
                      <br />
                      realizadas
                    </span>
                  </div>
                  <div className="metrica">
                    <span className="metrica__num">
                      {doador.pontos.toLocaleString("pt-BR")}
                    </span>
                    <span className="metrica__rotulo">
                      Pontos
                      <br />
                      acumulados
                    </span>
                  </div>
                  <div className="metrica">
                    <span className="metrica__num metrica__num--texto">
                      {primeiraPalavra(causaFavorita(doador.historico))}
                    </span>
                    <span className="metrica__rotulo">
                      Causa
                      <br />
                      favorita
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="painel__topo">
                  <span className="painel__titulo">
                    O poder da comunidade
                  </span>
                  <Link className="painel__link" href="/relatorio-impacto">
                    Relatório →
                  </Link>
                </div>
                <div className="metricas-coluna">
                  <div className="metrica">
                    <span className="metrica__num">+5k</span>
                    <span className="metrica__rotulo">
                      Vidas
                      <br />
                      impactadas
                    </span>
                  </div>
                  <div className="metrica">
                    <span className="metrica__num">12</span>
                    <span className="metrica__rotulo">
                      Países
                      <br />
                      alcançados
                    </span>
                  </div>
                  <div className="metrica">
                    <span className="metrica__num">1.2M</span>
                    <span className="metrica__rotulo">
                      Pontos
                      <br />
                      doados
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* ------------------------------------------- Loja (só doador) */}
        {ehDoador && (
          <section className="container secao-topo">
            <Reveal>
              <div className="cartao loja">
                <h3>UPLift Store</h3>
                <p className="loja__desc">
                  Use seus UPLift Points para resgatar passagens, cupons de apps
                  de entrega, descontos em faculdades e streamings.
                </p>
                <button
                  type="button"
                  className="btn btn--secundario"
                  onClick={() => abrir("loja")}
                >
                  🛍️ Entrar na loja
                </button>

                <div className="carrossel">
                  <span className="carrossel__rotulo">
                    Marcas que apoiam essa ideia
                  </span>
                  <div className="carrossel__janela">
                    <div className="carrossel__trilha">
                      {[...PATROCINADORES, ...PATROCINADORES].map((p, i) => (
                        <span className="patrocinador" key={i}>
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* ------------------------------------------ Como funciona */}
        <section className="container secao">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "8px" }}>
              <span className="eyebrow">Como o UPLift funciona</span>
            </div>
            <h2 className="pagina-titulo" style={{ textAlign: "center" }}>
              Ajudar nunca foi tão simples
            </h2>
          </Reveal>

          <div className="passos" style={{ marginTop: "36px" }}>
            <Reveal atraso={0}>
              <article className="passo">
                <div className="passo__num">1</div>
                <h4>Escolha uma causa</h4>
                <p>
                  Navegue por projetos verificados e faça sua doação com
                  segurança.
                </p>
              </article>
            </Reveal>
            <Reveal atraso={90}>
              <article className="passo">
                <div className="passo__num">2</div>
                <h4>Acumule pontos</h4>
                <p>
                  Cada ação confirmada gera UPLift Points automaticamente no seu
                  perfil.
                </p>
              </article>
            </Reveal>
            <Reveal atraso={180}>
              <article className="passo">
                <div className="passo__num">3</div>
                <h4>Acompanhe e cresça</h4>
                <p>
                  Veja o impacto real da sua ajuda e troque pontos por
                  benefícios.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="centro">
            <Link className="btn btn--secundario" href="/funcionamento">
              Entender a mecânica completa →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
