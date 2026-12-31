# Refatoração arquitetural de componentes

**Status:** diretriz ativa para a refatoração do frontend.

**Escopo:** todos os componentes de `src/Components` e `src/DesignSystem`, sem limitar a auditoria às telas já citadas ou aos componentes com mais props.

Este documento define o método de auditoria, os critérios de decisão e o fluxo de execução desta refatoração. Ele complementa o `AGENTS.md`, que continua sendo a referência obrigatória para as convenções do projeto. Em caso de conflito, o `AGENTS.md` prevalece.

`reusability-and-responsibility-audit.md` permanece como histórico de uma auditoria anterior. Não deve ser tratado como inventário atual nem como substituto deste plano.

## 1. Resultado esperado

A refatoração deve melhorar a arquitetura, não apenas diminuir contagens. O resultado precisa ter:

- componentes pequenos, coesos e com uma responsabilidade clara;
- contratos explícitos, com props que representem dados e ações realmente necessários;
- estado global consumido da fonte de verdade, sem atravessar componentes intermediários apenas para ser repassado;
- nenhuma duplicação desnecessária de estado, derivação, comportamento ou estrutura visual;
- uma implementação compartilhada para responsabilidades realmente iguais;
- componentes reutilizáveis genéricos em relação ao domínio, sem dependência de Digimon, coleção, inventário ou gameplay quando isso não for necessário;
- telas compostas com sistemas compartilhados para layout, transição, loading e feedback;
- separação correta entre apresentação, estado, domínio, integração e dados.

O critério de sucesso é reduzir acoplamento e duplicação, esclarecer quem possui cada estado e permitir que uma mudança seja feita em um único lugar. Quantidade de props ou linhas é somente um indicador para investigação.

## 2. Cobertura integral

A auditoria deve percorrer todos os componentes das cinco camadas de Atomic Design em `src/Components/{atoms,molecules,organisms,templates,pages}` e todos os componentes de `src/DesignSystem`. Incluir também os hooks, stores, helpers, tipos, catálogos, estilos, exports e consumidores que participam de cada fluxo. Pastas legadas por área ou domínio não são categorias de organização válidas.

Incluir páginas, layers, containers, controles, cards, tabelas, listas, modais, diálogos, componentes auxiliares e de composição. Inspecionar também hooks, tipos, helpers, stores, caches, catálogos, estilos e consumidores que participam dos fluxos.

Não limitar o trabalho a componentes mencionados anteriormente, componentes com muitas props, nomes semelhantes ou `Main/Game`. Componentes pequenos também podem duplicar comportamento; componentes grandes podem concentrar responsabilidades; componentes intermediários podem apenas encaminhar dados.

### 2.1 Inventário baseado nos contratos TypeScript

O inventário deve reconhecer contratos efetivos usando TypeScript, não somente regex ou AST simplificada de desestruturação. Incluir props inline, aliases e interfaces importadas, interseções, tipos utilitários, componentes que recebem `props` como objeto, propriedades opcionais, callbacks, children, slots, render props e cadeias de repasse.

Para cada componente, registrar:

| Dimensão         | Inspeção                                                 |
| ---------------- | -------------------------------------------------------- |
| Responsabilidade | O que representa e por que muda                          |
| Contrato         | Tipo de props, callbacks, slots e quantidade efetiva     |
| Origem dos dados | Props, hooks, contexto, query, catálogo ou cálculo local |
| Estado           | Remoto, global, local, derivado ou duplicado             |
| Dependências     | Hooks, helpers, componentes, serviços e catálogos        |
| Composição       | Filhos, consumidores e dados repassados                  |
| Apresentação     | JSX, stylesheet, tokens e diferenças visuais             |
| Reutilização     | Consumidores atuais e oportunidades reais                |
| Risco            | Efeito de mover estado, hooks, callbacks ou efeitos      |

Registrar caminhos e evidências concretas. Identificar hipóteses como hipóteses, sem transformá-las em achados confirmados.

### 2.2 Duplicação semântica

Busca por clones literais não é suficiente. Comparar grupos por finalidade, responsabilidade, estrutura JSX, comportamento, estado, ciclo de vida, contratos de dados, transformações, componentes usados, estilos, animações e estados de loading/erro/sucesso/retry.

Diferenças pequenas de título, ícone, conteúdo, ação, backdrop ou modo de exibição não justificam automaticamente duas implementações. Similaridade visual isolada também não justifica abstração quando as responsabilidades ou os ciclos de vida forem diferentes.

## 3. Props, estado e propriedade dos dados

### 3.1 Investigar cada prop

Uma assinatura extensa é gatilho de investigação, não violação automática. Para cada propriedade, responder:

1. É dado específico do componente ou está sendo apenas encaminhado?
2. A fonte de verdade já existe em store, hook ou cache?
3. É derivável de outra informação recebida?
4. O componente precisa dela para cumprir sua responsabilidade?
5. O componente intermediário transforma o valor ou somente o repassa?
6. O estado pertence ao pai, ao filho, à navegação ou a um sistema compartilhado?
7. A prop representa uma diferença semântica real?

Não remover props apenas para reduzir a contagem. Não concluir a tarefa enquanto contrato e propriedade do estado continuarem confusos.

### 3.2 Fonte única de verdade

Respeitar as fronteiras existentes:

- **Estado remoto autenticado do jogador:** TanStack Query, na chave definida em `player-cloud-state.md`. Perfil, coleção, Digitamas e demais dados do jogador consomem o mesmo cache.
- **Atualizações remotas:** respostas autoritativas do backend e eventos realtime atualizam o cache existente. Não criar cópias paralelas nem sincronizações manuais.
- **Cache espacial de Access Points:** permanece sob responsabilidade do repositório espacial. Não criar outro cache de query para os mesmos dados.
- **Estado local de interface:** fica no componente ou hook que possui a interação e o ciclo de vida.
- **Estado compartilhado de interface e operações do cliente:** preferir Zustand. O store deve conter apenas estado/ações realmente compartilhados; não duplicar nele dados remotos já mantidos pelo TanStack Query.
- **React Context:** não introduzir novos Contexts sem discutir a necessidade arquitetural. Context só é apropriado quando o valor tem escopo e ciclo de vida claramente delimitados por um provider e não representa estado compartilhado melhor atendido por Zustand. Não criar Context apenas para eliminar props.
- **Estado derivado:** calcular a partir da fonte de verdade; não armazenar cópias que precisem ser sincronizadas.
- **Navegação e transições:** pertencem ao sistema que coordena a navegação. Não duplicar controladores em componentes descendentes.

Antes de mover um hook para um filho, verificar se isso cria outra instância de controller, fluxo, listener, efeito, request ou operação. Não duplicar propriedade de estado para reduzir props.

### 3.3 Props legítimas e contratos

Props continuam corretas quando representam item selecionado, dados específicos da composição, conteúdo de um slot, configuração semântica ou callback que precisa retornar ao componente que possui a navegação ou operação.

Callbacks não devem virar estado global apenas para eliminar uma prop. Se o pai é dono da operação, encaminhar sua ação pode ser o contrato correto.

Não trocar várias props por um objeto genérico chamado `controller`, `manager`, `config` ou similar quando ele apenas agrupa o mesmo contrato. Não criar um hook monolítico exclusivamente para reduzir a assinatura do componente.

Consolidar valores somente quando formarem uma unidade coesa, com significado, responsabilidade e consumidores reais. A API deve continuar compreensível no ponto de uso.

Componentes intermediários que apenas repassam valores precisam ser analisados: eliminar o repasse, aproximar o consumidor da fonte apropriada ou manter o callback no pai quando isso refletir a propriedade real. Não eliminar camadas de composição úteis nem introduzir contexto global sem uma fronteira clara.

## 4. Reutilização e generalização

Quando componentes têm a mesma finalidade e repetem estrutura ou comportamento relevante, avaliar uma implementação comum. Preservar diferenças legítimas com props semânticas, `children`, slots tipados ou dados configuráveis.

A unificação de `DigimonDetailsCarouselPage` em `DigimonDetailsScreenPage`, com slot opcional de backdrop, é referência de composição: compartilhar a página e deixar o consumidor fornecer a região adicional.

Não abstrair apenas porque duas partes usam as mesmas tags ou classes. Evitar wrappers sem responsabilidade, microcomponentes artificiais, flags booleanas em excesso, `variant` sem diferença semântica, props de espaçamento usadas por um único consumidor e componentes genéricos que conhecem vários domínios.

Se a diferença existir somente no CSS de um consumidor, mantê-la no componente dono. Não duplicar componentes para mudar somente título, ícone, classe ou pequena região visual.

Revisar componentes com nomes de domínio para determinar se a responsabilidade é exclusiva ou se representam padrões reutilizáveis que receberam nome específico por terem sido criados para o primeiro consumidor. Quando forem reutilizáveis, movê-los para a área correta, atualizar consumidores e remover componente antigo, exports e referências obsoletas.

Componentes genéricos não devem importar stores, catálogos ou regras de gameplay. O Design System permanece independente de gameplay.

## 5. Responsabilidades por camada

### Componentes

Coordenam apresentação, composição e interação visual. Não acumulam regras de domínio, persistência, requests, normalização ou fluxos independentes. Extrair seções quando tiverem estrutura, estado, comportamento ou complexidade visual próprios.

### Hooks e sistemas

Hooks ficam em `Helpers/Systems/<System>` e seguem `use<Name>.hook.ts`. Coordenam estado, efeitos, ciclo de vida, listeners e integração com APIs. Reutilizar sistemas existentes antes de criar outros mecanismos de loading, navegação, transição, swipe, feedback ou operação assíncrona. Não criar hooks monolíticos para substituir componentes monolíticos.

### Helpers e funções

Cada função helper deve ter seu próprio arquivo `<name>.helper.ts`. Não agrupar funções independentes no mesmo módulo por domínio. Funções puras não dependem de React, DOM, armazenamento ou rede. Regras de domínio e gameplay ficam fora do JSX.

### Catálogos e tipos

Todos os catálogos de dados devem ser arquivos `.ts`, não `.tsx`, incluindo Digimons, attacks, items e demais domínios. Não criar helpers redundantes para localizar arte quando o catálogo já contém a referência correspondente.

**Exceção explícita:** não refatorar nem recriar pools no frontend nesta iniciativa. A definição dos pools pertence ao backend e o estado de mundo retornado pela API é a fonte consumida pelo frontend. Não reintroduzir pools locais como fonte paralela nem alterar esse contrato durante a refatoração de componentes.

### Infraestrutura transversal de telas

Revisar o uso de `GameScreenLayout`, viewport/superfície de jogo, navegação, swipe, transições, loading inicial, requests, erro/retry, modais, tabelas, listas e conteúdo rolável.

Compartilhar infraestrutura quando responsabilidade e ciclo de vida forem comuns. Não criar controladores globais que conheçam regras específicas de cada tela.

## 6. Estrutura obrigatória

Aplicar rigorosamente o `AGENTS.md`:

- cada componente em seu próprio diretório;
- diretórios de componentes irmãos no nível correto da área; nunca aninhar um componente dentro do diretório de outro;
- arquivos `ComponentName.component.tsx`, `ComponentName.style.css` e `index.ts`;
- named exports e imports internos com `@/` nos componentes;
- estilos junto do componente proprietário;
- hooks em `Helpers/Systems`;
- um arquivo por função helper;
- tipos compartilhados em `Types`, com sufixo `.type.ts`;
- Design System independente de gameplay;
- componentes e folhas CSS com meta de até 100 linhas. Acima disso, decompor ou registrar justificativa técnica específica.

Não criar subdiretórios para aninhar componentes. Componentes extraídos devem ser diretórios irmãos na área apropriada.

Manter classes semânticas e escopadas, uma classe por elemento, estados em atributos `data-*`, sem BEM ou classes condicionais empilhadas. Não introduzir estilos globais improvisados nem medidas fixas fora dos tokens de `src/Assets/vars.css`.

### Nomes por responsabilidade

Evitar prefixos que apenas repetem o diretório de contexto. Em `src/Components/Main/Game`, não prefixar componentes com `Game` só porque pertencem à área de jogo; o nome deve identificar sua responsabilidade. Reservar `Game` para conceitos em que a palavra faça parte do domínio ou diferencie semanticamente o componente, não como namespace implícito.

Preferir nomes que descrevam o papel observável do componente. Por exemplo, `GameListGroup` deve explicitar que é recolhível (`CollapsibleListGroup`) e `GameListGroups` deve descrever a composição (`GroupedList`). Da mesma forma, `GameTabs` vira `TabBar`, `GameSwipePages` vira `SwipePages` e `GameSwipeTabPanel` vira `SwipeTabPanel`.

Ao renomear, atualizar em conjunto diretório, arquivos, componente exportado, props type, barrel, imports, story title, fixtures e prefixos CSS. Não manter aliases antigos nem criar wrappers de compatibilidade sem consumidor real.

Renomear em famílias pequenas e coerentes. Não remover `Game` de nomes de forma automática: `GameScene` e o componente raiz `Game` devem ser avaliados pelo significado de domínio antes de qualquer alteração.

## 7. Método de auditoria

A auditoria deve preceder patches orientados apenas por contagem de props.

### Etapa A — mapa completo

1. Confirmar branch, HEAD, PR e working tree.
2. Ler `AGENTS.md` e documentação arquitetural relacionada.
3. Enumerar todos os componentes e contratos de props com TypeScript.
4. Mapear hooks, stores, caches e fontes de dados.
5. Mapear relações pai-filho e cadeias de repasse.
6. Agrupar componentes por finalidade, comportamento e estrutura.

### Etapa B — análise aprofundada

Para cada grupo, ler implementação, tipos, hooks, helpers, estilos e consumidores; reconstruir o fluxo de dados; identificar estado duplicado, derivações repetidas, acoplamento e duplicação semântica; comparar ciclo de vida e comportamento; verificar sistemas compartilhados existentes; registrar riscos de mover estado, requests, callbacks ou efeitos.

### Etapa C — relatório integral

Entregar matriz cobrindo todo o projeto, com componente/caminho, problema confirmado/evidência, categoria, severidade, impacto, confiança, componentes relacionados, solução proposta, dependências, riscos, sequência e validação necessária.

Categorias mínimas: prop drilling, estado duplicado, responsabilidade misturada, duplicação semântica, especificidade indevida e estrutura inconsistente.

Agrupar problemas que dependem da mesma decisão arquitetural. Não propor correções isoladas quando a causa estiver em um sistema compartilhado. Contagens preliminares e buscas estáticas são apenas ponto de partida; a análise TypeScript completa e a leitura manual podem confirmar, reclassificar ou descartar candidatos.

### Etapa D — execução

Somente depois de entender o grupo afetado:

1. Definir unidade pequena e coesa.
2. Registrar o comportamento que precisa permanecer.
3. Corrigir a causa arquitetural, não apenas a assinatura.
4. Atualizar tipos, consumidores, stories e documentação afetados.
5. Validar a unidade e revisar o diff.
6. Criar commit pequeno.
7. Reportar o resultado antes de iniciar a próxima unidade.

## 8. Ordem de execução

Refinar pelo relatório integral e pelas dependências. Sequência inicial:

1. Auditoria e mapa completo de componentes, estado, props, dependências e duplicações.
2. Correção da propriedade dos dados e remoção de repasses redundantes, sem duplicar controllers.
3. Consolidação de sistemas transversais de navegação, transição, loading, requests e feedback quando houver duplicação confirmada.
4. Unificação semântica de componentes equivalentes, com variações por contratos claros.
5. Generalização de componentes reutilizáveis específicos, sem levar domínio ao Design System.
6. Decomposição de responsabilidades reais, ownership de CSS e composição de telas.
7. Revisão dos consumidores, exports, stories, imports, acessibilidade e documentação.

Essa ordem não autoriza agrupar domínios em um único commit. Cada mudança deve ser pequena, verificável e reversível.

## 9. Execução e comunicação obrigatórias

- Trabalhar na branch de desenvolvimento estabelecida, nunca em `main`.
- Não fazer merge, rebase, force-push, alterar base do PR ou fazer deploy sem solicitação explícita.
- Não usar datas em nomes de branch, PR, commit ou identificadores.
- Não acumular refatorações antes de validar e reportar.
- Executar uma unidade por vez: implementar, formatar, validar, revisar, commitar e reportar antes da próxima.
- Não declarar conclusão porque props ou linhas diminuíram.
- Não introduzir mudanças especulativas, helpers redundantes, wrappers vazios ou abstrações sem consumidores reais.
- Não alterar gameplay, dados ou contratos de API quando o objetivo for somente arquitetura.
- Não substituir auditoria documental/estrutural por validação visual ou criação de infraestrutura de testes.
- Nunca afirmar que uma verificação foi executada sem executá-la.

Após cada unidade, reportar:

- **Alterado:** arquivos e responsabilidade refatorada.
- **Validado:** comandos realmente executados e resultados.
- **Pendente:** itens que ainda precisam de análise ou validação.
- **Bloqueios:** impedimentos reais.

Informar o commit criado. Se não houver commit, explicar o motivo. Não iniciar a próxima unidade silenciosamente.

## 10. Critérios de conclusão

A iniciativa só estará concluída quando:

- todos os componentes de `src/Components` e `src/DesignSystem` tiverem sido inventariados e revisados;
- todos os contratos de props tiverem sido avaliados pela semântica, origem e fluxo, incluindo aliases e repasses intermediários;
- duplicações semânticas tiverem sido comparadas manualmente, não apenas por clones textuais;
- cada achado confirmado tiver sido corrigido ou registrado como exceção justificada;
- componentes genéricos não dependerem de domínio de gameplay;
- estado remoto e derivado não estiverem duplicados;
- listas extensas de props não tiverem sido escondidas em objetos controladores;
- componentes, exports, stories, imports e estilos substituídos tiverem sido removidos ou atualizados;
- diretórios, arquivos, hooks, helpers e catálogos respeitarem as regras do projeto;
- arquivos alterados respeitarem limites de tamanho ou tiverem justificativa;
- `npm run format:check` e `npm run build` tiverem resultado registrado;
- cada unidade tiver seu próprio commit e relatório;
- branch, PR e deploy permanecerem sob controle explícito do usuário.

Build e formatação não comprovam equivalência funcional. GPS, MapLibre, toque, swipe, transições, WebSocket e operações assíncronas só podem ser declarados validados após execução real desses fluxos.

## 11. Estado inicial conhecido

A branch atual já contém refatorações anteriores de estado e reutilização, mas nem todas representam a arquitetura final pretendida.

A redução de props feita em `GameCollectionLayer` é **parcial**. O componente ainda possui contrato extenso e precisa ser reavaliado junto de `GameSceneController`, `useGameCollection`, `useGameNavigation` e das demais camadas. Não usar essa redução como modelo de sucesso nem considerá-la concluída porque alguns dados globais deixaram de ser repassados.

O PR #193 permanece aberto. Esta documentação não autoriza merge ou deploy nem transforma automaticamente o conteúdo atual do PR em arquitetura aprovada.

---

**Regra central:** entender o fluxo completo antes de modificar o componente; corrigir a responsabilidade real; validar e reportar uma unidade por vez.

## 12. Regras arquiteturais adicionais — Atomic Design, stores, textos e GameData

### Atomic Design

A estrutura definitiva de componentes de aplicação é `src/Components/{Atoms,Molecules,Organisms,Templates,Pages}`. Todos os nomes de diretórios são PascalCase, inclusive as cinco camadas. Cada componente existe diretamente dentro de uma única camada, sem pastas intermediárias por área/domínio. `Global`, `Main` e `Main/Game` são estruturas legadas a eliminar progressivamente. Não aninhar diretórios de componentes.

O `DesignSystem` continua independente de gameplay e reservado a primitivos compartilhados, conceitualmente átomos; não duplicar seus componentes dentro de `Components/Atoms`. Elementos HTML isolados não justificam um componente por si só.

### Nomenclatura de arquivos e diretórios

Todos os diretórios e todos os nomes-base de arquivos do código da aplicação usam PascalCase. Isso inclui nomes de camadas, componentes, hooks, helpers, stores, tipos, entidades de `GameData`, stories, estilos e barrels. Os sufixos semânticos também usam PascalCase (`.Component.tsx`, `.Hook.ts`, `.Helper.ts`, `.Store.ts`, `.Type.ts`, `.Item.ts`). Somente as extensões técnicas permanecem minúsculas. Barrels usam `Index.ts`, não `index.ts`.

Exemplos: `Components/Organisms/DataView/DataView.Component.tsx`, `Helpers/Systems/PlayerCloud/BootstrapPlayerCloudSession.Helper.ts`, `Stores/GameNavigation.Store.ts`, `GameData/Digimon/Agumon.Digimon.ts`, `GameData/Items/DigimentalCourage.Item.ts`.

Os nomes de arquivos seguem PascalCase independentemente dos IDs e valores do catálogo. Preservar no conteúdo os identificadores, nomes oficiais, valores e exports; renomear o arquivo não altera os dados.

Arquivos e diretórios com nomes literais obrigatórios por ferramentas/runtimes externas (por exemplo `package.json`, `tsconfig.json`, `.gitignore`, `.github` e a raiz técnica `src`) são exceções; essa exceção não autoriza novos nomes fora de PascalCase no código da aplicação.

### Zustand

Todo store Zustand fica em `src/stores`. Hooks permanecem em `Helpers/Systems`; helpers continuam separados por função. Não duplicar dados remotos do TanStack Query nos stores.

### Textos

Para interpolações de JavaScript, usar template literals com `${content}`, em vez de placeholders `{content}` dentro de strings entre aspas. Em `*.texts.ts`, tokens processados por `getTexts` (como `{{NAME}}`) ficam em template literals com crases, preservando o formato de substituição. Remover `General` quando for a única subdivisão do idioma; os arquivos `*.texts.ts` ficam diretamente em `Texts/<Language>`.

### GameData

Cada entidade de catálogo fica em arquivo `.ts` próprio no diretório PascalCase de seu domínio e usa nome-base PascalCase com sufixo semântico PascalCase: `Digimon/Agumon.Digimon.ts`, `Items/DigimentalCourage.Item.ts`, `Attacks/SanNoAwaFast.Attack.ts`, `Patterns/BaumonToLoogamon.Pattern.ts` e `ReferenceAttacks/Drillhornspecial.ReferenceAttack.ts`. Preservar no conteúdo os IDs canônicos e os nomes oficiais. Cada domínio exporta suas entidades por `Index.ts`. Não manter arquivos intermediários de simples reexportação nem `catalog-manifest`. `Catalogs` fica reservado a catálogos coletivos do mundo, como wild Digimon pools e nests. Não reintroduzir pools no frontend.

Essas regras complementam as etapas pequenas e verificáveis descritas acima; não autorizam uma migração massiva em um único commit.
