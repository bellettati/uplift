/**
 * Hierarquia de erros de domínio.
 *
 * HERANÇA aplicada a exceções: cada erro específico estende `DominioError`,
 * que por sua vez estende a classe nativa `Error`. Cada erro carrega o
 * `status` HTTP que a camada web deve devolver, mantendo o domínio
 * desacoplado do framework.
 */

export abstract class DominioError extends Error {
  /** Status HTTP sugerido para este tipo de erro. */
  abstract readonly status: number;

  constructor(mensagem: string) {
    super(mensagem);
    // Mantém o nome correto da classe ao serializar/loggar.
    this.name = new.target.name;
  }
}

export class UsuarioNaoEncontradoError extends DominioError {
  readonly status = 404;

  constructor(email: string) {
    super(`Usuário não encontrado: ${email}`);
  }
}

export class EmailJaCadastradoError extends DominioError {
  readonly status = 409;

  constructor(email: string) {
    super(`Já existe uma conta com o e-mail ${email}.`);
  }
}

export class CredenciaisInvalidasError extends DominioError {
  readonly status = 401;

  constructor() {
    super("E-mail ou senha incorretos.");
  }
}

export class DadosInvalidosError extends DominioError {
  readonly status = 400;

  constructor(mensagem = "Dados inválidos.") {
    super(mensagem);
  }
}
