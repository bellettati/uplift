# UPLift

Plataforma de doações que recompensa: o doador apoia causas verificadas,
acumula **UPLift Points** e acompanha o impacto da sua generosidade. Empresas
parceiras oferecem recompensas resgatáveis com os pontos.

Projeto acadêmico originalmente escrito em HTML/CSS/JS + backend em C++,
**reescrito em Next.js 14 (App Router) + TypeScript**, com um backend
**orientado a objetos** e interface otimizada para desktop e mobile.

---

## Stack

- **Next.js 14** (App Router) + **React 18**
- **TypeScript** (strict)
- **Inter** auto-hospedada via `@fontsource/inter` (sem dependência de CDN)
- CSS puro com design tokens (sem framework de UI)
- Persistência **em memória** (ver observação no fim)

---

## Como rodar localmente

Pré-requisito: **Node.js 18.17+** e **pnpm**.

```bash
pnpm install
pnpm dev
```

Acesse `http://localhost:3000`.

Para simular o ambiente de produção:

```bash
pnpm build
pnpm start
```

### Conta de demonstração

Já vem semeada no sistema (funciona logo na primeira visita):

```
e-mail: felipe@email.com
senha:  senha123
```

---

## Estrutura do projeto

```
app/
  api/                  rotas (route handlers) — a camada HTTP, bem fina
    cadastro/doador/    POST  cria doador
    cadastro/empresa/   POST  cria empresa
    doar/               POST  registra doação e credita pontos
    login/              POST  autentica
    perfil/             GET   perfil público por e-mail
    _responder.ts       traduz erros de domínio -> resposta HTTP
  components/           Header, Footer, Reveal, modais
  contexts/             AuthContext (sessão) e UIContext (modais)
  cadastro-doador/      páginas
  cadastro-empresa/
  funcionamento/
  relatorio-impacto/
  relatorio-pessoal/
  globals.css           reset, tokens e componentes compartilhados
  paginas.css           estilos por seção/página

lib/sistema/            >>> O CORAÇÃO ORIENTADO A OBJETOS <<<
  tipos.ts              DTOs públicos (formas que trafegam pela API)
  erros.ts              hierarquia de erros de domínio
  Doacao.ts             classe Doacao (regra valor -> pontos)
  Usuario.ts            classe abstrata base
  Doador.ts             subclasse (herança + composição)
  Empresa.ts            subclasse (polimorfismo)
  RepositorioUsuarios.ts  interface + implementação em memória
  SistemaArrecadacao.ts   orquestrador (serviço) com injeção de dependência
  instancia.ts          singleton do sistema
```

---

## Arquitetura orientada a objetos

Todo o domínio vive em `lib/sistema/`. As rotas da API apenas recebem o JSON,
chamam um método do sistema e devolvem a resposta — nenhuma regra de negócio
fica na camada web.

Conceitos de POO aplicados:

- **Abstração** — `Usuario` é uma classe abstrata; `RepositorioUsuarios` é uma
  interface. Programa-se contra contratos, não contra implementações.
- **Herança** — `Doador` e `Empresa` estendem `Usuario`. A própria hierarquia
  de erros (`DominioError` → `EmailJaCadastradoError`, etc.) usa herança.
- **Polimorfismo** — `tipo()` e `perfilPublico()` são abstratos e cada
  subclasse os implementa à sua maneira (o perfil de um doador tem pontos e
  histórico; o de uma empresa tem CNPJ e razão social).
- **Encapsulamento** — campos protegidos/privados com getters. A senha nunca
  sai do domínio: só é comparada internamente em `verificarSenha()`.
- **Composição** — um `Doador` possui uma lista de objetos `Doacao`; o
  `SistemaArrecadacao` possui um repositório e uma fila de doações.
- **Injeção de dependência** — o sistema recebe o repositório pronto, sem saber
  qual implementação está por trás.
- **Singleton** — uma única instância do sistema é compartilhada entre todas as
  rotas (`instancia.ts`).

---

## Rotas da API

| Método | Rota                     | Corpo / Query                              | Resposta            |
| ------ | ------------------------ | ------------------------------------------ | ------------------- |
| POST   | `/api/login`             | `{ email, senha }`                         | perfil \| 401       |
| POST   | `/api/cadastro/doador`   | `{ nome, cpf, email, senha }`              | perfil (201) \| 409 |
| POST   | `/api/cadastro/empresa`  | `{ razaoSocial, nomeFantasia, cnpj, email, senha }` | perfil (201) \| 409 |
| POST   | `/api/doar`              | `{ email, valor, causa }`                  | `{ pontosGanhos }`  |
| GET    | `/api/perfil?email=`     | —                                          | perfil \| 404       |

Cada R$ 1,00 doado vale **10 pontos** (`Doacao.PONTOS_POR_REAL`).

---

## Observação sobre persistência

Os dados são mantidos **em memória** (`RepositorioMemoria`). Em produção na
Vercel (ambiente serverless), o estado é **efêmero**: novos cadastros e doações
persistem enquanto a instância estiver "quente", mas se reiniciam em uma
invocação fria. A conta de demonstração (Felipe) é semeada na inicialização, então
funciona sempre.

Para persistência real, basta criar outra classe que implemente a interface
`RepositorioUsuarios` (ex.: um repositório com banco de dados) e injetá-la em
`instancia.ts` — nenhuma outra parte do código muda.

---

## Deploy na Vercel

1. Suba este projeto para um repositório no **GitHub** (ou GitLab/Bitbucket).
2. Acesse <https://vercel.com>, faça login e clique em **Add New… → Project**.
3. **Importe** o repositório do UPLift.
4. A Vercel detecta o Next.js automaticamente. Não é preciso configurar nada
   (sem variáveis de ambiente, sem build settings extras).
5. Clique em **Deploy** e aguarde (~1 minuto).
6. Pronto: a Vercel fornece a URL pública do projeto.

A cada `git push` para a branch principal, a Vercel refaz o deploy
automaticamente.
