import { Usuario } from "./Usuario";
import type { PerfilEmpresa, TipoUsuario } from "./tipos";

/**
 * Conta de uma empresa parceira. HERDA de `Usuario`.
 *
 * POLIMORFISMO: cumpre o mesmo contrato da base (`tipo()` / `perfilPublico()`),
 * porém com dados próprios (razão social, CNPJ) e uma forma de perfil
 * diferente da do doador. O nome de exibição é o nome fantasia.
 */
export class Empresa extends Usuario {
  constructor(
    private readonly _razaoSocial: string,
    private readonly _nomeFantasia: string,
    email: string,
    senha: string,
    private readonly _cnpj: string,
  ) {
    super(_nomeFantasia, email, senha);
  }

  get cnpj(): string {
    return this._cnpj;
  }

  tipo(): TipoUsuario {
    return "empresa";
  }

  perfilPublico(): PerfilEmpresa {
    return {
      tipo: "empresa",
      nome: this._nomeFantasia,
      email: this._email,
      razaoSocial: this._razaoSocial,
      nomeFantasia: this._nomeFantasia,
      cnpj: this._cnpj,
    };
  }
}
