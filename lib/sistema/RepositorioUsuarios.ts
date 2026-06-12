import type { Usuario } from "./Usuario";

/**
 * ABSTRAÇÃO da camada de persistência.
 *
 * Programar contra esta interface — e não contra um `Map` concreto — permite
 * trocar o armazenamento (memória hoje, banco de dados amanhã) sem alterar
 * uma linha do `SistemaArrecadacao`. É o ponto de extensão para persistência
 * real: basta criar outra classe que implemente `RepositorioUsuarios`.
 */
export interface RepositorioUsuarios {
  buscar(email: string): Usuario | undefined;
  existe(email: string): boolean;
  salvar(usuario: Usuario): void;
  todos(): Usuario[];
}

/**
 * Implementação em memória do repositório.
 *
 * Observação: em ambiente serverless (Vercel) o estado é efêmero — ele
 * reinicia entre invocações "frias". É suficiente para demonstração. Para
 * persistir de verdade, troque esta classe por uma que fale com um banco,
 * mantendo a mesma interface.
 */
export class RepositorioMemoria implements RepositorioUsuarios {
  private readonly usuarios = new Map<string, Usuario>();

  /** Normaliza o e-mail para servir de chave (case-insensitive). */
  private chave(email: string): string {
    return email.trim().toLowerCase();
  }

  buscar(email: string): Usuario | undefined {
    return this.usuarios.get(this.chave(email));
  }

  existe(email: string): boolean {
    return this.usuarios.has(this.chave(email));
  }

  salvar(usuario: Usuario): void {
    this.usuarios.set(this.chave(usuario.email), usuario);
  }

  todos(): Usuario[] {
    return [...this.usuarios.values()];
  }
}
