# Cálculo Trivial — Site oficial

Site institucional do Cálculo Trivial, planejado para apresentar o produto,
organizar conteúdos educacionais e oferecer informações úteis aos usuários. O
projeto deverá evoluir com foco em acessibilidade, desempenho, segurança e
experiência responsiva.

> **Estado atual:** o repositório contém a estrutura inicial gerada pelo Next.js.
> As páginas e evoluções descritas aqui e em `docs/` são planejadas; ainda não
> foram implementadas nem validadas como funcionalidades do produto.

## Stack

- Next.js 16.5.3 com App Router
- React 19 e TypeScript em modo estrito
- Tailwind CSS 4
- ESLint
- npm

O repositório do site é independente do aplicativo Flutter. Consulte
[AGENTS.md](./AGENTS.md) para limites de escopo e regras de trabalho.

## Desenvolvimento local

Requer uma versão de Node.js compatível com Next.js 16 e npm. Dependências
instaladas no projeto são descritas em `package.json` e `package-lock.json`.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Os comandos disponíveis são:

| Comando | Uso |
| --- | --- |
| `npm run dev` | Iniciar o servidor de desenvolvimento |
| `npm run lint` | Executar ESLint |
| `npm run build` | Criar a compilação de produção |
| `npm run start` | Servir uma compilação já criada |

O projeto foi validado anteriormente com `npm run lint` e `npm run build`.
Essa informação descreve a validação inicial, não uma execução nesta etapa.

## Documentação do projeto

- [Requisitos do produto](./docs/PRD.md)
- [Arquitetura](./docs/ARCHITECTURE.md)
- [Sistema de design](./docs/DESIGN_SYSTEM.md)
- [Roadmap](./docs/ROADMAP.md)

## Decisões e pendências

A identidade visual descrita em `docs/DESIGN_SYSTEM.md` é provisória; a
reformulação da logomarca aguarda aprovação. Conteúdo institucional, imagens do
aplicativo e outros fatos sobre o produto devem ser fornecidos ou aprovados
antes de publicação. Evoluções e etapas dependem de aprovação explícita.
