import type { DoacaoDTO } from "./tipos";

/**
 * Representa uma única doação.
 *
 * ENCAPSULAMENTO: a regra de conversão (valor em reais -> pontos) vive aqui,
 * em `pontosGerados()`, em vez de ficar espalhada pelo sistema. Qualquer
 * mudança na regra acontece num único lugar.
 */
export class Doacao {
  /** Cada R$ 1,00 doado vale 10 pontos. */
  static readonly PONTOS_POR_REAL = 10;

  readonly data: Date;

  constructor(
    public readonly emailDoador: string,
    public readonly valor: number,
    public readonly causa: string,
    data?: Date,
  ) {
    if (!Number.isFinite(valor) || valor <= 0) {
      throw new Error("Valor de doação inválido.");
    }
    this.data = data ?? new Date();
  }

  /** Pontos que esta doação concede ao doador. */
  pontosGerados(): number {
    return Math.floor(this.valor * Doacao.PONTOS_POR_REAL);
  }

  /** Converte para a forma serializável enviada ao cliente. */
  paraDTO(): DoacaoDTO {
    return {
      causa: this.causa,
      valor: this.valor,
      pontos: this.pontosGerados(),
      data: this.data.toISOString(),
    };
  }
}
