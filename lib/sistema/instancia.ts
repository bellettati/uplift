import { SistemaArrecadacao } from "./SistemaArrecadacao";
import { RepositorioMemoria } from "./RepositorioUsuarios";

/**
 * SINGLETON do sistema de arrecadação.
 *
 * A instância é montada com injeção de dependência (recebe o repositório em
 * memória). Em desenvolvimento o Next recarrega os módulos a cada alteração;
 * por isso guardamos a instância em `globalThis`, evitando recriar — e zerar —
 * o estado a cada hot-reload.
 */
const globalParaSistema = globalThis as unknown as {
  sistemaUplift?: SistemaArrecadacao;
};

export const sistema: SistemaArrecadacao =
  globalParaSistema.sistemaUplift ??
  new SistemaArrecadacao(new RepositorioMemoria());

if (process.env.NODE_ENV !== "production") {
  globalParaSistema.sistemaUplift = sistema;
}
