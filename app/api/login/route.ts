import { type NextRequest, NextResponse } from "next/server";
import { sistema } from "@/lib/sistema/instancia";
import { erroParaResposta } from "../_responder";

/** POST /api/login  ->  autentica e devolve o perfil público. */
export async function POST(req: NextRequest) {
  try {
    const { email, senha } = await req.json();
    const perfil = sistema.autenticar(String(email ?? ""), String(senha ?? ""));
    return NextResponse.json(perfil);
  } catch (erro) {
    return erroParaResposta(erro);
  }
}
