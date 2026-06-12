import Link from "next/link";
import SubHeader from "@/app/components/SubHeader";
import Reveal from "@/app/components/Reveal";

const PASSOS = [
  {
    n: 1,
    t: "Você se cadastra",
    d: "Crie sua conta gratuita na plataforma. É rápido, seguro e o primeiro passo para começar a mudar o mundo.",
  },
  {
    n: 2,
    t: "Escolhe uma causa",
    d: "Navegue por ONGs verificadas. Antes de doar, acesse o perfil da instituição, veja projetos anteriores e entenda exatamente para onde vai a sua ajuda.",
  },
  {
    n: 3,
    t: "Doe e pontue",
    d: "Ao confirmar a doação, o sistema calcula seus UPLift Points com base no valor doado. Eles caem na sua carteira virtual na mesma hora.",
  },
  {
    n: 4,
    t: "Acompanhe o impacto real",
    d: "No seu painel você não vê apenas números frios: recebe métricas mostrando quantas vidas a sua ajuda transformou.",
  },
];

const RECOMPENSAS = [
  {
    e: "✈️",
    t: "Viagens",
    d: "Descontos exclusivos em passagens aéreas e diárias de hotéis.",
  },
  {
    e: "🎬",
    t: "Streamings",
    d: "Abata o valor da mensalidade em plataformas de filmes e séries.",
  },
  {
    e: "🛍️",
    t: "Compras",
    d: "Cupons de desconto e cashback em dezenas de lojas parceiras.",
  },
];

export default function Funcionamento() {
  return (
    <>
      <SubHeader />
      <main className="container coluna-estreita">
        <div className="pagina-cabecalho">
          <span className="eyebrow">Como funciona</span>
          <h1 className="pagina-titulo">Sua jornada de impacto</h1>
          <p className="pagina-sub">
            Entenda como a sua vontade de ajudar se transforma em vidas
            alcançadas e benefícios exclusivos para você.
          </p>
        </div>

        <Reveal>
          <div className="jornada">
            {PASSOS.map((p) => (
              <div className="jornada__passo" key={p.n}>
                <div className="jornada__icone">{p.n}</div>
                <div className="jornada__conteudo">
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <section className="recompensas">
            <h3>🎁 O que fazer com seus pontos?</h3>
            <p>
              Sua generosidade volta para você. Troque seus UPLift Points por
              benefícios na nossa rede de empresas parceiras.
            </p>
            <div className="recompensas__grid">
              {RECOMPENSAS.map((r) => (
                <div className="recompensa" key={r.t}>
                  <div className="recompensa__emoji" aria-hidden="true">
                    {r.e}
                  </div>
                  <h4>{r.t}</h4>
                  <p>{r.d}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "28px" }}>
              <Link className="btn btn--claro btn--bloco" href="/cadastro-doador">
                Criar minha conta agora
              </Link>
            </div>
          </section>
        </Reveal>
      </main>
    </>
  );
}
