import { Doacao } from "./Doacao";
import { Doador } from "./Doador";
import { Empresa } from "./Empresa";
import type { RepositorioUsuarios } from "./RepositorioUsuarios";
import type { PerfilUsuario } from "./tipos";
import {
  CredenciaisInvalidasError,
  DadosInvalidosError,
  EmailJaCadastradoError,
  UsuarioNaoEncontradoError,
} from "./erros";

/**
 * Orquestrador do domínio (camada de serviço).
 *
 * - COMPOSIÇÃO + INJEÇÃO DE DEPENDÊNCIA: recebe um `RepositorioUsuarios`
 *   pronto, sem conhecer a implementação concreta por trás dele.
 * - Mantém uma fila (`Doacao[]`) de doações a processar, espelhando a
 *   `queue` do projeto original em C++.
 * - Concentra as regras de negócio e lança erros de domínio quando algo
 *   viola um invariante.
 */
export class SistemaArrecadacao {
  /** Fila de doações recebidas, na ordem de chegada (FIFO). */
  private readonly fila: Doacao[] = [];

  constructor(private readonly repositorio: RepositorioUsuarios) {
    this.semear();
  }

  cadastrarDoador(
    nome: string,
    cpf: string,
    email: string,
    senha: string,
  ): PerfilUsuario {
    this.exigir(!!(nome && cpf && email && senha), "Preencha todos os campos.");
    if (this.repositorio.existe(email)) {
      throw new EmailJaCadastradoError(email);
    }
    const doador = new Doador(nome, email, senha, cpf);
    this.repositorio.salvar(doador);
    return doador.perfilPublico();
  }

  cadastrarEmpresa(
    razaoSocial: string,
    nomeFantasia: string,
    email: string,
    senha: string,
    cnpj: string,
  ): PerfilUsuario {
    this.exigir(
      !!(razaoSocial && nomeFantasia && email && senha && cnpj),
      "Preencha todos os campos.",
    );
    if (this.repositorio.existe(email)) {
      throw new EmailJaCadastradoError(email);
    }
    const empresa = new Empresa(razaoSocial, nomeFantasia, email, senha, cnpj);
    this.repositorio.salvar(empresa);
    return empresa.perfilPublico();
  }

  autenticar(email: string, senha: string): PerfilUsuario {
    const usuario = this.repositorio.buscar(email);
    if (!usuario || !usuario.verificarSenha(senha)) {
      throw new CredenciaisInvalidasError();
    }
    return usuario.perfilPublico();
  }

  /**
   * Recebe uma doação: valida o doador, enfileira e credita os pontos.
   * @returns os pontos ganhos com a doação.
   */
  receberDoacao(email: string, valor: number, causa: string): number {
    this.exigir(!!causa, "Selecione uma causa.");
    if (!Number.isFinite(valor) || valor <= 0) {
      throw new DadosInvalidosError("Informe um valor de doação válido.");
    }

    const usuario = this.repositorio.buscar(email);
    if (!usuario) {
      throw new UsuarioNaoEncontradoError(email);
    }
    // Só doadores doam — empresas oferecem recompensas. Uso de `instanceof`
    // para distinguir o tipo concreto em tempo de execução.
    if (!(usuario instanceof Doador)) {
      throw new DadosInvalidosError("Apenas contas de doador podem doar.");
    }

    const doacao = new Doacao(email, valor, causa);
    this.fila.push(doacao);
    return usuario.registrarDoacao(doacao);
  }

  buscarPerfil(email: string): PerfilUsuario {
    const usuario = this.repositorio.buscar(email);
    if (!usuario) {
      throw new UsuarioNaoEncontradoError(email);
    }
    return usuario.perfilPublico();
  }

  // --------------------------------------------------------------------- //
  // Internos
  // --------------------------------------------------------------------- //

  /** Pequeno utilitário de validação que padroniza o erro lançado. */
  private exigir(condicao: boolean, mensagem: string): void {
    if (!condicao) {
      throw new DadosInvalidosError(mensagem);
    }
  }

  /**
   * Popula uma conta de demonstração para que o app já funcione na primeira
   * visita (mesmo em uma instância recém-iniciada). Espelha o histórico do
   * relatório pessoal de exemplo.
   *
   * Conta demo:  felipe@email.com  /  senha123
   */
  private semear(): void {
    const felipe = new Doador(
      "Felipe Neves",
      "felipe@email.com",
      "senha123",
      "000.000.000-00",
    );

    const historicoInicial: ReadonlyArray<[number, string, string]> = [
      [120, "Água Limpa Para Todos", "2026-02-10"],
      [80, "Saúde e Nutrição Infantil", "2026-04-02"],
      [150, "Água Limpa Para Todos", "2026-05-15"],
    ];

    for (const [valor, causa, data] of historicoInicial) {
      felipe.registrarDoacao(
        new Doacao("felipe@email.com", valor, causa, new Date(data)),
      );
    }

    this.repositorio.salvar(felipe);
  }
}
