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

## Decisões aprovadas — Etapa 2: Design System Web (17/12/2026)

### Tokens complementares (contraste validado)
- Texto secundário: #475467 (7,7:1 sobre branco)
- Azul hover: #1D4ED8 (texto branco 6,7:1)
- Texto em seção escura: #E6EDF7 / secundário #A8B8CC sobre #07111F
- Borda: #D9E2EC · Erro: #B42318 · Sucesso: #027A48 (sempre com texto/ícone, nunca só cor)
- Ciano #06B6D4: acento sobre fundo escuro ou detalhe decorativo; nunca texto, link ou foco em fundo claro (2,4:1)

### Tipografia
- Roboto 400/500/700 via next/font, escala fluida com clamp
- Corpo 1rem–1,125rem, entrelinha 1,6, largura de leitura ~68ch

### Espaçamento e componentes
- Base 4/8px; seções 48px (celular) a 80–96px (desktop); container ~1120px
- Botão primário: azul principal, texto branco, altura mínima 48px, raio 12px
- Foco visível: contorno de 3px com afastamento em todo elemento interativo
- Cards: branco, borda fina, sombra sutil, raio 16px; hover só em card clicável
- Movimento discreto, respeitando prefers-reduced-motion
- Mobile-first, sem menu hambúrguer; botão da Play encurta para "Baixar app" no celular
