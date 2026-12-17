# PRD — Site oficial do Cálculo Trivial

**Status:** documento inicial; requisitos sujeitos a aprovação.  
**Escopo deste documento:** orientar o planejamento do site, sem declarar
funcionalidades do aplicativo ou páginas web já implementadas.

## 1. Visão do produto

Construir um site institucional profissional para o Cálculo Trivial, que
apresente informações verificadas sobre o produto, organize conteúdos
educacionais e possa evoluir gradualmente para uma plataforma educacional.

O site deve ser responsivo, acessível, rápido, seguro e preparado para SEO. A
identidade visual deve parecer sofisticada, tecnológica, criativa e profissional,
sem depender de padrões genéricos de interfaces. Sempre que disponíveis e
aprovadas, devem ser priorizadas imagens reais do aplicativo.

## 2. Público e necessidades

O público, suas necessidades específicas e os objetivos de conversão ainda
precisam ser definidos com as partes interessadas. Até essa validação:

- não presumir perfis demográficos ou educacionais;
- não inventar pesquisas, avaliações, depoimentos, resultados ou números de
  usuários;
- não apresentar afirmações institucionais sem fonte aprovada.

## 3. Páginas iniciais planejadas

As páginas a seguir compõem o escopo inicial desejado. Conteúdo, URLs e
prioridade final devem ser confirmados antes da implementação.

| Página | Objetivo |
| --- | --- |
| Início | Apresentar o Cálculo Trivial e orientar a navegação. |
| Conteúdos educacionais | Reunir e organizar conteúdo educacional aprovado. |
| Funcionalidades | Explicar somente funcionalidades confirmadas do produto. |
| Sobre | Publicar informações institucionais fornecidas e aprovadas. |
| Novidades | Divulgar atualizações verificadas, sem presumir frequência editorial. |
| Suporte e FAQ | Responder dúvidas com informações confirmadas e indicar canais de suporte aprovados. |
| Política de privacidade | Explicar práticas de dados mediante revisão e aprovação apropriadas. |
| Termos de uso | Apresentar termos aprovados, sem substituir revisão jurídica. |
| Exclusão de conta | Documentar um processo de exclusão que corresponda ao produto real. |
| Download na Google Play | Direcionar à listagem oficial, após confirmação da URL. |

Não presumir que todas as páginas serão publicadas simultaneamente. Políticas,
termos, exclusão de conta, dados de suporte e links externos dependem de fontes
oficiais e aprovação antes de publicação.

## 4. Evoluções futuras

Estas ideias são possibilidades futuras, não compromissos de entrega nem
funcionalidades existentes:

- aulas interativas na web;
- Laboratório Matemático utilizando JSXGraph;
- demonstrações matemáticas reutilizáveis entre web e Flutter;
- Tutor Trivial;
- autenticação e sincronização de progresso.

Cada evolução requer descoberta de requisitos, avaliação técnica, análise de
privacidade e segurança, estimativa e aprovação próprias.

## 5. Princípios e requisitos não funcionais

### Acessibilidade

- Buscar conformidade com WCAG 2.2 nível AA.
- Permitir navegação por teclado, foco perceptível, estrutura semântica e
  hierarquia correta de títulos.
- Fornecer alternativas textuais significativas para imagens informativas e
  não depender exclusivamente de cor para transmitir informação.
- Verificar contraste, zoom, adaptação a diferentes larguras e suporte a
  tecnologias assistivas.
- Respeitar preferências de movimento reduzido sempre que houver movimento.

### SEO e conteúdo

- Utilizar metadados, títulos, URLs e estrutura semântica claros por página.
- Publicar apenas conteúdo original ou devidamente autorizado, preciso e
  aprovado.
- Preparar links compartilháveis e indexação sem sacrificar privacidade.
- Não usar dados estruturados para representar avaliações, organizações ou
  fatos que não tenham sido confirmados.

### Desempenho

- Preferir recursos otimizados, carregamento proporcional à necessidade e
  componentes de servidor quando adequados.
- Medir Core Web Vitals em páginas representativas antes de definir metas
  quantitativas específicas.
- Evitar dependências e serviços desnecessários.

### Segurança e privacidade

- Minimizar coleta e retenção de dados; não conectar ao Firebase de produção.
- Revisar qualquer integração, formulário, análise ou armazenamento antes de
  introduzi-los.
- Não incluir segredos no cliente ou no controle de versão.
- Definir controles, responsáveis e requisitos legais com as pessoas
  apropriadas antes de tratar dados pessoais.

### Responsividade e compatibilidade

- Projetar para telas pequenas, médias e grandes e para entrada por toque,
  teclado e ponteiro.
- Definir navegadores e dispositivos suportados na etapa de implementação.

## 6. Restrições e itens a confirmar

- Manter o site em repositório separado, sem alterações no repositório Flutter.
- Nenhum acesso ou integração ao Firebase de produção.
- Não contratar serviços pagos nem instalar dependências sem aprovação.
- Não inventar fatos, funcionalidades ou métricas.
- Reformulação da logomarca pendente de aprovação.
- Confirmar URLs oficiais, canais de suporte, conteúdo institucional, política
  de dados e disponibilidade de imagens reais do aplicativo.
- Obter aprovação das etapas antes de iniciar implementação.

## 7. Critérios de aceite para páginas futuras

Uma página só deve ser considerada pronta quando:

1. seu conteúdo e propósito tiverem responsável e aprovação;
2. funcionar em larguras de tela suportadas e puder ser usada por teclado;
3. semântica, contraste, foco e alternativas textuais tiverem sido verificados;
4. metadados e links estiverem corretos e não levarem a destinos fictícios;
5. não expuser dados pessoais, segredos ou informações não confirmadas;
6. passar pelas verificações de qualidade definidas para a etapa.

Critérios técnicos e metas mensuráveis devem ser especificados por etapa, com
resultados verificados em vez de presumidos.

## Decisões aprovadas — Etapa 1: escopo e navegação da v1 (17/12/2026)

- Menu da v1: Início · Aprender · Suporte + botão destacado "Baixar na Google Play".
- Rotas da v1: Início (/), Aprender (/aprender), Funções (/aprender/funcoes) e Suporte (/suporte).
- A home apresenta o app; não haverá página "O App" separada na v1.
- A aula de Funções é pública, sem conta: explicação curta, gráfico, exemplo resolvido e três exercícios com gabarito revelável.
- Suporte apenas por e-mail (suporte.calculotrivial@gmail.com), sem formulário na v1.
- Rodapé com Suporte, Google Play e Privacidade — o link de Privacidade só entra após confirmação do endereço oficial da política existente.
- Fora da v1: demais páginas previstas, novas aulas, laboratório JSXGraph, demonstrações, Tutor Trivial, autenticação/sincronização de progresso e reformulação da logomarca.
