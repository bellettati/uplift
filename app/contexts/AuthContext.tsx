"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DoacaoDTO, PerfilUsuario } from "@/lib/sistema/tipos";

const CHAVE = "uplift_usuario";

interface AuthContextValor {
  usuario: PerfilUsuario | null;
  /** true depois que tentamos ler o localStorage (evita "piscar"). */
  carregado: boolean;
  login: (perfil: PerfilUsuario) => void;
  logout: () => void;
  /** Atualiza o estado local após uma doação, sem nova ida ao servidor. */
  registrarDoacaoLocal: (doacao: DoacaoDTO) => void;
}

const AuthContext = createContext<AuthContextValor | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<PerfilUsuario | null>(null);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (bruto) setUsuario(JSON.parse(bruto) as PerfilUsuario);
    } catch {
      /* JSON inválido — ignora */
    }
    setCarregado(true);
  }, []);

  const persistir = useCallback((proximo: PerfilUsuario | null) => {
    setUsuario(proximo);
    try {
      if (proximo) localStorage.setItem(CHAVE, JSON.stringify(proximo));
      else localStorage.removeItem(CHAVE);
    } catch {
      /* storage indisponível — segue só em memória */
    }
  }, []);

  const login = useCallback(
    (perfil: PerfilUsuario) => persistir(perfil),
    [persistir],
  );

  const logout = useCallback(() => persistir(null), [persistir]);

  const registrarDoacaoLocal = useCallback((doacao: DoacaoDTO) => {
    setUsuario((atual) => {
      if (!atual || atual.tipo !== "doador") return atual;
      const proximo: PerfilUsuario = {
        ...atual,
        pontos: atual.pontos + doacao.pontos,
        historico: [doacao, ...atual.historico],
      };
      try {
        localStorage.setItem(CHAVE, JSON.stringify(proximo));
      } catch {
        /* ignora */
      }
      return proximo;
    });
  }, []);

  const valor = useMemo(
    () => ({ usuario, carregado, login, logout, registrarDoacaoLocal }),
    [usuario, carregado, login, logout, registrarDoacaoLocal],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValor {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth deve ser usado dentro de <AuthProvider>.");
  }
  return ctx;
}
