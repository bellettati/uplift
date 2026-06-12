import { Usuario } from "./Usuario";
import { Doacao } from "./Doacao";
import type { PerfilDoador, TipoUsuario } from "./tipos";

/**
 * Conta de um doador. HERDA de `Usuario`.
 *
 * COMPOSIÇÃO: um Doador possui (has-a) uma lista de objetos `Doacao` em seu
 * histórico. O saldo de pontos é mantido de forma encapsulada e só muda
 * através de `registrarDoacao()`, garantindo o invariante (pontos sempre
 * coerentes com o histórico).
 */
export class Doador extends Usuario {
  private _pontos = 0;
  private readonly _historico: Doacao[] = [];

  constructor(
    nome: string,
    email: string,
    senha: string,
    private readonly _cpf: string,
  ) {
    super(nome, email, senha);
  }

  get pontos(): number {
    return this._pontos;
  }

  get cpf(): string {
    return this._cpf;
  }

  /**
   * Registra a doação no histórico e credita os pontos correspondentes.
   * @returns os pontos ganhos com esta doação.
   */
  registrarDoacao(doacao: Doacao): number {
    const ganhos = doacao.pontosGerados();
    this._pontos += ganhos;
    this._historico.unshift(doacao); // mais recentes primeiro
    return ganhos;
  }

  tipo(): TipoUsuario {
    return "doador";
  }

  perfilPublico(): PerfilDoador {
    return {
      tipo: "doador",
      nome: this._nome,
      email: this._email,
      pontos: this._pontos,
      historico: this._historico.map((d) => d.paraDTO()),
    };
  }
}
