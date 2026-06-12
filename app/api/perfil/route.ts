import { type NextRequest, NextResponse } from "next/server";
import { sistema } from "@/lib/sistema/instancia";
import { erroParaResposta } from "../_responder";

export const dynamic = "force-dynamic";

/** GET /api/perfil?email=...  ->  perfil público atual do usuário. */
export async function GET(req: NextRequest) {
  try {
    const email = req.nextUrl.searchParams.get("email") ?? "";
    const perfil = sistema.buscarPerfil(email.trim());
    return NextResponse.json(perfil);
  } catch (erro) {
    return erroParaResposta(erro);
  }
}
