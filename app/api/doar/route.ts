import { type NextRequest, NextResponse } from "next/server";
import { sistema } from "@/lib/sistema/instancia";
import { erroParaResposta } from "../_responder";

/** POST /api/doar  ->  registra a doação e devolve os pontos ganhos. */
export async function POST(req: NextRequest) {
  try {
    const { email, valor, causa } = await req.json();
    const pontosGanhos = sistema.receberDoacao(
      String(email ?? "").trim(),
      Number(valor),
      String(causa ?? "").trim(),
    );
    return NextResponse.json({
      status: "sucesso",
      mensagem: "Doação recebida e na fila!",
      pontosGanhos,
    });
  } catch (erro) {
    return erroParaResposta(erro);
  }
}
