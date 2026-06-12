import { type NextRequest, NextResponse } from "next/server";
import { sistema } from "@/lib/sistema/instancia";
import { erroParaResposta } from "../../_responder";

/** POST /api/cadastro/empresa  ->  cria uma empresa parceira e devolve o perfil. */
export async function POST(req: NextRequest) {
  try {
    const { razaoSocial, nomeFantasia, cnpj, email, senha } = await req.json();
    const perfil = sistema.cadastrarEmpresa(
      String(razaoSocial ?? "").trim(),
      String(nomeFantasia ?? "").trim(),
      String(email ?? "").trim(),
      String(senha ?? ""),
      String(cnpj ?? "").trim(),
    );
    return NextResponse.json(perfil, { status: 201 });
  } catch (erro) {
    return erroParaResposta(erro);
  }
}
