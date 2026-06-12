import { type NextRequest, NextResponse } from "next/server";
import { sistema } from "@/lib/sistema/instancia";
import { erroParaResposta } from "../../_responder";

/** POST /api/cadastro/doador  ->  cria um doador e devolve o perfil. */
export async function POST(req: NextRequest) {
  try {
    const { nome, cpf, email, senha } = await req.json();
    const perfil = sistema.cadastrarDoador(
      String(nome ?? "").trim(),
      String(cpf ?? "").trim(),
      String(email ?? "").trim(),
      String(senha ?? ""),
    );
    return NextResponse.json(perfil, { status: 201 });
  } catch (erro) {
    return erroParaResposta(erro);
  }
}
