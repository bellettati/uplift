import { NextResponse } from "next/server";
import { DominioError } from "@/lib/sistema/erros";

/**
 * Traduz um erro qualquer em uma resposta HTTP.
 *
 * Erros de domínio (`DominioError`) carregam o próprio status; qualquer outra
 * exceção vira 500. Mantém a camada web fina: o domínio não conhece HTTP.
 *
 * O prefixo "_" no nome do arquivo faz o Next ignorá-lo no roteamento — é só
 * um módulo utilitário compartilhado pelas rotas.
 */
export function erroParaResposta(erro: unknown): NextResponse {
  if (erro instanceof DominioError) {
    return NextResponse.json({ erro: erro.message }, { status: erro.status });
  }
  console.error("[UPLift] erro inesperado:", erro);
  return NextResponse.json(
    { erro: "Erro interno no servidor." },
    { status: 500 },
  );
}
