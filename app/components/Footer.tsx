import Link from "next/link";

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="container rodape__interno">
        <div>
          <div className="rodape__marca">
            UP<b>Lift</b>
          </div>
          <p className="rodape__texto">
            Conectamos generosidade a quem mais precisa. Doe, acumule pontos e
            acompanhe seu impacto.
          </p>
        </div>
        <nav className="rodape__links" aria-label="Rodapé">
          <Link href="/relatorio-impacto">Impacto</Link>
          <Link href="/funcionamento">Como funciona</Link>
          <Link href="/cadastro-doador">Criar conta</Link>
        </nav>
      </div>
      <div className="rodape__base">
        <div className="container">
          © {new Date().getFullYear()} UPLift · Projeto acadêmico
        </div>
      </div>
    </footer>
  );
}
