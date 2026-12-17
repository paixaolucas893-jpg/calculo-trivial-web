<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Cálculo Trivial Web — Diretrizes para agentes

## Contexto do projeto

Este repositório contém o site institucional do Cálculo Trivial, separado do
aplicativo Flutter original. A implementação atual é apenas o starter do Next.js;
as páginas e funcionalidades descritas na documentação são objetivos planejados,
não recursos já disponíveis.

Leia [README.md](./README.md) e os documentos em [docs/](./docs/) antes de
trabalhar em requisitos, arquitetura ou identidade visual.

## Limites obrigatórios

- Não modificar o repositório original do aplicativo Flutter.
- Não conectar, consultar ou alterar o Firebase de produção.
- Não inventar funcionalidades, depoimentos, avaliações, métricas, usuários ou
  informações institucionais. Sinalize lacunas e peça conteúdo aprovado.
- Não contratar serviços pagos nem instalar dependências sem aprovação explícita.
- Não implementar páginas ou componentes sem aprovação explícita da etapa.
- Trabalhar em etapas; apresentar o resultado e aguardar aprovação antes de
  avançar para a próxima etapa.
- Não criar commits, fazer push ou realizar deploy sem autorização explícita.
- Priorizar acessibilidade, SEO, segurança, privacidade e desempenho.
- Atualizar a documentação quando uma alteração aprovada mudar decisões ou
  comportamentos documentados.

## Processo de trabalho

1. Inspecione o estado existente antes de propor ou fazer alterações.
2. Confirme escopo, fontes de conteúdo e decisões ainda pendentes antes de
   assumir fatos não documentados.
3. Faça somente as alterações aprovadas e mantenha-as pequenas e focadas.
4. Execute a validação mais relevante disponível e informe claramente o
   resultado; não declare testes não executados como aprovados.
5. Ao concluir uma etapa, resuma entregas, validação e pendências e aguarde
   aprovação para prosseguir.
