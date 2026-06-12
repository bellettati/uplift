import SubHeader from "@/app/components/SubHeader";
import Reveal from "@/app/components/Reveal";

interface Causa {
  nome: string;
  local: string;
  pontos: string;
  vidas: string;
  fotos: [string, string, string];
}

const CAUSAS: Causa[] = [
  {
    nome: "Água Limpa Para Todos",
    local: "📍 Angola 🇦🇴",
    pontos: "450.000 pts",
    vidas: "2.100 vidas",
    fotos: [
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80",
      "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=600&q=80",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    ],
  },
  {
    nome: "Educação Sem Fronteiras",
    local: "📍 Brasil 🇧🇷",
    pontos: "320.000 pts",
    vidas: "1.500 vidas",
    fotos: [
      "https://images.unsplash.com/photo-1473649085228-583485e6e4d7?w=600&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    ],
  },
  {
    nome: "Refúgio e Esperança",
    local: "📍 Síria 🇸🇾",
    pontos: "180.000 pts",
    vidas: "850 vidas",
    fotos: [
      "https://images.unsplash.com/photo-1524601500432-1e1a4c71d692?w=600&q=80",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=600&q=80",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&q=80",
    ],
  },
  {
    nome: "Saúde e Nutrição Infantil",
    local: "📍 Haiti 🇭🇹",
    pontos: "150.000 pts",
    vidas: "500 vidas",
    fotos: [
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=600&q=80",
      "https://images.unsplash.com/photo-1504159506876-f8338247a14a?w=600&q=80",
    ],
  },
];

export default function RelatorioImpacto() {
  return (
    <>
      <SubHeader />
      <main className="container coluna-media">
        <div className="pagina-cabecalho">
          <span className="eyebrow">Transparência</span>
          <h1 className="pagina-titulo">Transparência e impacto</h1>
          <p className="pagina-sub">
            Veja como a comunidade UPLift está transformando a doação de pontos
            em mudanças reais pelo mundo.
          </p>
        </div>

        <Reveal>
          <div className="cartao faixa-metricas">
            <div className="metrica-bloco">
              <span className="metrica-bloco__num">5.200</span>
              <span className="metrica-bloco__rotulo">
                Vidas
                <br />
                impactadas
              </span>
            </div>
            <div className="metrica-bloco">
              <span className="metrica-bloco__num">12</span>
              <span className="metrica-bloco__rotulo">
                Países
                <br />
                alcançados
              </span>
            </div>
            <div className="metrica-bloco">
              <span className="metrica-bloco__num">1.2M</span>
              <span className="metrica-bloco__rotulo">
                Pontos
                <br />
                doados
              </span>
            </div>
          </div>
        </Reveal>

        <h2 className="titulo-secao" style={{ marginTop: "48px" }}>
          Detalhamento por causa
        </h2>

        <div className="causas">
          {CAUSAS.map((c) => (
            <Reveal key={c.nome}>
              <article className="causa">
                <div className="causa__fundo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="causa__img anim-1" src={c.fotos[0]} alt="" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="causa__img anim-2" src={c.fotos[1]} alt="" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="causa__img anim-3" src={c.fotos[2]} alt="" />
                </div>
                <div className="causa__conteudo">
                  <h4>{c.nome}</h4>
                  <span className="causa__local">{c.local}</span>
                  <div className="causa__dados">
                    <span className="selo selo--pontos">{c.pontos}</span>
                    <span className="selo selo--escuro">{c.vidas}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <h2 className="titulo-secao" style={{ marginTop: "48px" }}>
          Rede de solidariedade
        </h2>
        <p className="texto-relatorio" style={{ marginBottom: "48px" }}>
          Nossos doadores já destinaram pontos para projetos sediados no Brasil,
          Angola, Moçambique, Cabo Verde, Haiti, Síria, Líbano, Índia, Quênia,
          Colômbia, Venezuela e Madagascar.
        </p>
      </main>
    </>
  );
}
