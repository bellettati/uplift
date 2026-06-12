import Link from "next/link";

/** Cabeçalho enxuto das páginas internas: voltar + marca centralizada. */
export default function SubHeader() {
  return (
    <header className="subcabecalho">
      <div className="container subcabecalho__interno">
        <Link href="/" className="voltar">
          ← Voltar
        </Link>
        <Link href="/" className="marca">
          UP<b>Lift</b>
        </Link>
        <span aria-hidden="true" />
      </div>
    </header>
  );
}
