# Arquitetura — Site oficial do Cálculo Trivial

**Status:** descrição do starter atual e diretrizes de evolução propostas.
Esta documentação não afirma que páginas, serviços ou integrações planejadas
já existam.

## 1. Estado atual observado

- Aplicação Next.js 16.5.3 com App Router e diretório de código em `src/`.
- A rota existente é `src/app/page.tsx`, ainda com conteúdo demonstrativo do
  starter Next.js.
- `src/app/layout.tsx` define o layout raiz e metadados provisórios do starter.
- `src/app/globals.css` importa Tailwind CSS 4 e contém estilos iniciais.
- `next.config.ts` habilita `cacheComponents` e `partialPrefetching` e configura
  o loader Turbopack de Tailwind.
- `tsconfig.json` habilita modo estrito e o alias `@/*` para `src/*`.
- Os scripts npm existentes são `dev`, `build`, `start` e `lint`.
- Não há estrutura de conteúdo, backend ou integração com Firebase observada
  nesta inspeção.

O estado da implementação pode mudar. Esta seção deve ser atualizada quando
mudanças aprovadas alterarem a estrutura ou as decisões descritas.

## 2. Princípios arquiteturais

- Manter o site desacoplado do aplicativo Flutter e de seu repositório.
- Adotar progressivamente o App Router e recursos nativos do Next.js adequados
  à versão instalada, confirmando a documentação local antes de mudanças de
  código.
- Preferir componentes de servidor; usar componentes de cliente apenas quando
  houver necessidade real de interação no navegador.
- Manter conteúdo, apresentação e lógica de domínio separados quando a
  complexidade justificar essa separação.
- Tratar integrações externas como decisões explícitas, com análise de
  segurança, privacidade, custo, operação e aprovação.
- Não acessar Firebase de produção. Qualquer necessidade futura de ambiente de
  desenvolvimento ou teste requer definição e aprovação próprias.

## 3. Organização proposta

A estrutura abaixo é uma direção, não uma instrução para criar arquivos nesta
etapa:

```text
src/
  app/
    (site)/
      page.tsx
      conteudos/
      funcionalidades/
      sobre/
      novidades/
      suporte/
      privacidade/
      termos/
      exclusao-de-conta/
      download/
    layout.tsx
    globals.css
  components/
    layout/
    ui/
  content/
  lib/
public/
  images/
docs/
```

Aplicar grupos de rotas, diretórios e componentes compartilhados somente quando
forem úteis à navegação e à manutenção reais. Não criar uma camada abstrata
prematuramente. Confirmar slugs e nomenclatura das páginas antes de fixá-los.

## 4. Conteúdo e mídia

- Usar textos institucionais e descrições de produto aprovados como fonte de
  verdade.
- Preservar proveniência e direitos de uso de materiais editoriais e visuais.
- Priorizar capturas reais do aplicativo, se fornecidas e aprovadas; não
  substituir por telas ou funcionalidades fictícias.
- Decidir por etapa se conteúdo ficará em módulos locais, MDX ou CMS. Não
  introduzir CMS ou serviço pago sem decisão e aprovação.
- Manter conteúdo legal revisado e versionado com processo de atualização
  definido.

## 5. Integrações e dados

No escopo atual, não há backend nem dependência de Firebase aprovada. Não
adicionar autenticação, telemetria, formulários com persistência ou sincronização
sem requisitos específicos e autorização. Para integrações futuras, documentar
dados coletados, finalidade, retenção, responsáveis, controles de acesso,
segredos e plano de falha antes da implementação.

As demonstrações compartilhadas entre web e Flutter e o Tutor Trivial são
direções futuras que exigirão desenho de contratos e limites entre aplicações.
Não acoplar o site ao aplicativo Flutter para antecipar essas possibilidades.

## 6. Renderização, SEO e desempenho

- Definir estratégia por página: conteúdo predominantemente público deve ser
  renderizado de modo compatível com indexação; comportamento interativo deve
  permanecer localizado no cliente quando necessário.
- Rever cache e revalidação com base em requisitos de atualização do conteúdo;
  opções presentes no `next.config.ts` devem ser entendidas antes de mudanças.
- Definir metadados por rota, canonicalização, sitemap e robots quando houver
  páginas publicáveis e URLs aprovadas.
- Otimizar imagens e fontes usando recursos suportados pela versão instalada,
  avaliando desempenho e privacidade da origem dos recursos.
- Medir o efeito das decisões; não declarar metas ou resultados sem medição.

## 7. Qualidade e segurança

Comandos atualmente disponíveis:

```bash
npm run lint
npm run build
```

O projeto não apresenta no momento scripts de teste automatizado, verificação
de tipos independente ou suíte e2e. A necessidade de incluí-los deve ser
avaliada e aprovada conforme a implementação evoluir; não instalar ferramentas
nesta etapa.

Toda alteração aprovada deve considerar tipagem estrita, validação de entrada,
proteção de dados, cabeçalhos e configuração de produção pertinentes. Deploy e
integração contínua com GitHub ou Vercel são possibilidades futuras, não estão
configurados nem autorizados por este documento.
