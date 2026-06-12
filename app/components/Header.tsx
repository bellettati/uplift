"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/app/contexts/AuthContext";
import { useUI } from "@/app/contexts/UIContext";

function iniciais(nome: string): string {
  const p = nome.trim().split(/\s+/);
  return ((p[0]?.[0] ?? "") + (p[1]?.[0] ?? "")).toUpperCase();
}

function IconeMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function IconeFechar() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

export default function Header() {
  const { usuario } = useAuth();
  const { abrir } = useUI();
  const [menu, setMenu] = useState(false);

  return (
    <header className="cabecalho">
      <div className="container cabecalho__interno">
        <Link href="/" className="marca" onClick={() => setMenu(false)}>
          UP<b>Lift</b>
        </Link>

        <nav className="nav" aria-label="Principal">
          <Link className="nav__link" href="/relatorio-impacto">
            Impacto
          </Link>
          <Link className="nav__link" href="/funcionamento">
            Funcionamento
          </Link>
          {!usuario && (
            <button type="button" className="nav__botao" onClick={() => abrir("tipoCadastro")}>
              Criar conta
            </button>
          )}
        </nav>

        <div className="cabecalho__acoes">
          {usuario ? (
            <button
              type="button"
              className="avatar-btn"
              onClick={() => abrir("perfil")}
              aria-label="Meu perfil"
            >
              <span className="avatar-iniciais">{iniciais(usuario.nome)}</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primario cabecalho__entrar"
              onClick={() => abrir("login")}
            >
              Entrar
            </button>
          )}

          <button
            type="button"
            className="menu-btn"
            aria-label="Abrir menu"
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <IconeFechar /> : <IconeMenu />}
          </button>
        </div>
      </div>

      <div className={`menu-mobile${menu ? " aberto" : ""}`}>
        <ul>
          <li>
            <Link href="/relatorio-impacto" onClick={() => setMenu(false)}>
              Impacto
            </Link>
          </li>
          <li>
            <Link href="/funcionamento" onClick={() => setMenu(false)}>
              Funcionamento
            </Link>
          </li>
          {usuario ? (
            <li>
              <Link href="/relatorio-pessoal" onClick={() => setMenu(false)}>
                Relatório pessoal
              </Link>
            </li>
          ) : (
            <li>
              <button
                type="button"
                className="menu-link-botao"
                onClick={() => {
                  setMenu(false);
                  abrir("tipoCadastro");
                }}
              >
                Criar conta
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
