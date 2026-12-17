# Sistema de design — Cálculo Trivial

**Status:** identidade visual provisória para orientar exploração futura.
Valores e direção abaixo não significam que tokens, fontes ou componentes já
estejam implementados.

## 1. Direção visual

Construir uma linguagem sofisticada, tecnológica, criativa, profissional e
minimalista. Evitar composições genéricas de landing pages e interfaces com
aparência automaticamente gerada. A interface deve ser clara, editorialmente
intencional e reconhecível como produto educacional.

Quando disponíveis e aprovadas, usar imagens reais do aplicativo em vez de
mockups inventados. Não simular funcionalidades ou telas que não existam.

**Slogan:** “Domine o cálculo. Evolua além.”

**Logomarca:** reformulação futura pendente de aprovação. Até lá, não presumir
que uma proposta nova esteja aprovada nem redesenhar a marca nesta etapa.

## 2. Paleta provisória

| Token semântico | Valor | Uso pretendido |
| --- | --- | --- |
| Azul principal | `#2563EB` | Ações primárias e destaques de marca. |
| Azul profundo | `#07111F` | Áreas de alto contraste e elementos de marca. |
| Ciano | `#06B6D4` | Destaques secundários, com verificação de contraste por contexto. |
| Fundo | `#F7F9FC` | Fundo geral de páginas claras. |
| Superfície | `#FFFFFF` | Cartões, painéis e áreas de conteúdo. |
| Texto principal | `#101828` | Texto primário em superfícies claras. |

Esses valores são referências iniciais, não uma paleta completa. Definir cores
de texto secundário, bordas, estados de interação, erro, sucesso e aviso após
validar os pares de contraste e os requisitos de tema. Não usar cor isoladamente
para expressar estado.

## 3. Tipografia

- **Fonte de marca pretendida:** Roboto.
- **Estado atual:** o starter usa Geist via `next/font`; Roboto ainda não está
  configurada.
- Confirmar disponibilidade, método de entrega, cobertura de caracteres,
  licenciamento e impacto de desempenho antes de adotar.
- Definir escala tipográfica, pesos, altura de linha e largura de leitura por
  contexto, priorizando legibilidade e zoom.
- Evitar blocos longos em caixa alta ou tamanhos pequenos para texto essencial.

## 4. Layout e responsividade

- Usar uma grade e espaçamento consistentes, com largura de leitura confortável.
- Priorizar hierarquia e composição responsivas em vez de reduzir layouts de
  desktop sem adaptação.
- Assegurar alvos interativos adequados, conteúdo sem cortes e zoom de texto.
- Definir breakpoints e tokens dimensionais na etapa de implementação,
  orientando-se pelo conteúdo e não por dispositivos presumidos.

## 5. Componentes e interação

Componentes futuros devem ter estados claros de repouso, hover, foco,
pressionado, desabilitado e carregamento quando aplicáveis. Interações devem
funcionar com teclado e tecnologias assistivas, apresentar foco visível e
respeitar `prefers-reduced-motion`.

Não definir nem implementar uma biblioteca de componentes nesta etapa. Ao
introduzi-la, documentar variantes necessárias com exemplos reais, sem adicionar
abstrações ou variantes especulativas.

## 6. Acessibilidade visual e conteúdo

- Usar contraste WCAG 2.2 AA como critério de projeto; verificar combinações
  reais de texto, ícones e controles.
- Usar títulos com hierarquia semântica e rótulos explícitos para controles.
- Fornecer texto alternativo conforme a finalidade da imagem; imagens
  decorativas devem ser ignoradas por leitores de tela.
- Não incorporar texto essencial em imagens.
- Evitar animações desnecessárias; disponibilizar alternativa de movimento
  reduzido.

## 7. Evolução e aprovação

Antes de transformar este guia em tokens ou UI, validar a logomarca, a fonte, os
contrastes, as imagens reais disponíveis e as aplicações prioritárias. Registrar
decisões aprovadas e manter esta documentação atualizada; itens provisórios
devem continuar identificados como tais.
