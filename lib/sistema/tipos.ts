/**
 * Tipos (DTOs) compartilhados entre o backend e o frontend.
 *
 * São as formas "públicas" do domínio — o que trafega pela API. Nunca
 * expõem a senha do usuário.
 */

export type TipoUsuario = "doador" | "empresa";

/** Uma doação já serializada para envio ao cliente. */
export interface DoacaoDTO {
  causa: string;
  valor: number;
  pontos: number;
  /** Data em formato ISO 8601. */
  data: string;
}

/** Perfil público de um doador. */
export interface PerfilDoador {
  tipo: "doador";
  nome: string;
  email: string;
  pontos: number;
  historico: DoacaoDTO[];
}

/** Perfil público de uma empresa parceira. */
export interface PerfilEmpresa {
  tipo: "empresa";
  nome: string;
  email: string;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
}

/**
 * União discriminada (pelo campo `tipo`) dos perfis possíveis.
 * Reflete, no nível de tipos, o polimorfismo das subclasses de Usuario.
 */
export type PerfilUsuario = PerfilDoador | PerfilEmpresa;
