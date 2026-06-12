import type { PerfilUsuario, TipoUsuario } from "./tipos";

/**
 * Classe base ABSTRATA para qualquer conta da plataforma.
 *
 * - ABSTRAÇÃO: não pode ser instanciada diretamente; define apenas o contrato
 *   comum a todas as contas.
 * - ENCAPSULAMENTO: `nome`, `email` e `senha` são protegidos. A senha nunca
 *   sai do domínio — só é comparada internamente por `verificarSenha()`.
 * - POLIMORFISMO: `tipo()` e `perfilPublico()` são abstratos; cada subclasse
 *   (Doador, Empresa) os implementa à sua maneira.
 */
export abstract class Usuario {
  protected constructor(
    protected _nome: string,
    protected readonly _email: string,
    protected _senha: string,
  ) {}

  get nome(): string {
    return this._nome;
  }

  get email(): string {
    return this._email;
  }

  /** Compara a senha informada com a armazenada, sem expô-la. */
  verificarSenha(senha: string): boolean {
    return this._senha === senha;
  }

  /** Discriminador do tipo concreto da conta. */
  abstract tipo(): TipoUsuario;

  /** Perfil seguro (sem senha) para envio ao cliente. */
  abstract perfilPublico(): PerfilUsuario;
}
