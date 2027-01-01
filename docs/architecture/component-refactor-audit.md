# Auditoria arquitetural de componentes

**Branch:** `refactor/shared-game-data-grid`
**HEAD analisado:** `b0cc38425de38253a2072341121bc829f2b91aeb`
**Escopo:** `src/Components`, `src/DesignSystem` e os sistemas/hooks/helpers que alimentam esses componentes.
**Status:** snapshot histórico do diagnóstico inicial. A seção 0 registra as refatorações aplicadas e o estado conhecido no HEAD atual; as seções seguintes preservam evidências do snapshot original e não devem ser tratadas como inventário atual.

Esta auditoria acompanha `component-refactor-guidelines.md`. Contagem de props é um sinal de investigação, não um critério automático de refatoração. Semelhança visual, por si só, também não justifica fundir componentes.

## 0. Estado atual da refatoração

**Snapshot de código revisado:** `7ba44bf3b622a208ed456541c66d4e3ae13da803`.

As seções seguintes preservam o diagnóstico original em `b0cc38425de38253a2072341121bc829f2b91aeb`. A subseção **Atualizações recentes do HEAD** é a referência autoritativa para as refatorações mais novas; bullets posteriores que descrevam versões anteriores devem ser tratados como histórico.

### Alterações aplicadas desde o snapshot

### Atualizações recentes do HEAD

**HEAD revisado:** `7ba44bf3b622a208ed456541c66d4e3ae13da803`.

As mudanças abaixo atualizam observações anteriores desta auditoria e prevalecem quando houver divergência:

- **Preferências de visualização:** o formato da Enciclopédia pertence a `useDigitalEncyclopediaStore`; o da Coleção pertence a `useDigimonCollectionStore`; o do Inventário pertence a `useInventoryDisplayFormatStore`. As preferências da Enciclopédia e do Inventário preservam suas chaves existentes no `localStorage`. A Coleção mantém o formato na store e o preserva durante `reset`.
- **DataView:** é a composição compartilhada para Coleção, Enciclopédia, Digitamas, categorias do Inventário e lista de amigos. `onSelect` é opcional. A apresentação aceita `visual`, `title`, `meta`, `description`, `trailing` e `leadingSize`; `meta` alimenta a célula secundária da grade e funciona como fallback de descrição na lista quando `description` não é especificada. `description: null` suprime o texto secundário e `trailing: null` suprime a seta automática.
- **Agrupamento:** a composição de grupos foi incorporada diretamente em `DataView`; o wrapper `GroupedList` e seus arquivos foram removidos. `CollapsibleListGroup` permanece porque mantém estado de expansão e semântica acessível. `groupSortedItems` usa `Map`, preservando a ordem da primeira ocorrência das chaves e a ordem dos itens; `GetGroupedVisibleFriends.Helper.ts` foi removido e a lista de amigos usa o agrupador compartilhado.
- **Inventário:** `InventoryCategory` usa `DataView` para os formatos de grade e lista. `InventoryItem` e seus arquivos exclusivos foram removidos. `InventoryScreenTabPage` recebe apenas `categories`; `InventoryCategory` lê o formato diretamente da store, sem repasse por props.
- **Digitamas:** `DigitamaCollectionList` usa `DataView` em modo somente leitura, preservando a grade, o espaço vertical e o estado vazio.
- **Amizades:** `FriendList` usa `DataView` e o hook `useFriendList`, que concentra busca, ordenação, agrupamento e seleção. `FriendListItem` foi removido; `FriendRequestItem` usa `ListItem` diretamente. `formatGiftSentAt` agora vive em `FormatGiftSentAt.Helper.ts`. `FriendProfileActions` recebe cinco campos explícitos (`friendshipId`, `profile`, `isGiftBusy`, `sendGift`, `openGift`), em vez de um objeto `profileState`; notificações são emitidas diretamente por `useGameNotificationsStore`.
- **Ficha do Digimon:** `DigimonDetailsScreenActions` deixou de encaminhar o objeto `dialogs`. A página monta `DigimonDetailsScreenDialogs` diretamente; o componente de ações recebe apenas `displayName` e `onDecompose`.
- **Perfil:** `ProfileActivity` deixou de expor as flags sem consumidores `showProgress` e `showMetrics`; seu tipo exclusivo foi removido. O componente continua lendo o perfil pelo hook proprietário e compondo progresso, streaks e métricas.
- **Validação destas mudanças:** a árvore e os diffs dos commits foram conferidos estaticamente. O GitHub não publicou `check_runs` para os HEADs consultados; build, Prettier, testes e validação visual não foram executados nesta sessão.

- **Nomenclatura de catálogos:** os registros de ataques, ataques de referência, Fields, Digitamas, itens e Evolution Patterns passaram a nomes de arquivo PascalCase com sufixos semânticos (`.Attack.ts`, `.ReferenceAttack.ts`, `.Field.ts`, `.Digitama.ts`, `.Item.ts`, `.ItemCategory.ts` e `.Pattern.ts`). Os imports e exports dos respectivos barrels foram atualizados sem alterar IDs ou conteúdo dos registros.
- **GameViewport:** os arquivos do componente, story, stylesheet, tipo e barrel foram padronizados para PascalCase. O cálculo de escala foi extraído para `GetGameViewportScale.Helper.ts`; o comportamento de escala e os listeners foram preservados. O Storybook agora reconhece stories PascalCase e as stories ainda não migradas.
- **Métricas do perfil:** `PlayerProfileMetricGroup` foi removido por não possuir comportamento próprio e ter apenas um consumidor. `ProfileMetricsList` compõe diretamente as seções semânticas, mantendo títulos e nomes acessíveis; componente, tipo, story, stylesheet e barrel exclusivos foram removidos.
- **Nomenclatura PascalCase de componentes:** os arquivos de `DigimonArtwork`, `CaptureHeader`, `WorldPointHeader`, `ProfileIdentity`, `SpeciesIdentity`, `ProfileRenameControl`, `PlayerProfileButton`, `ProfileStreaks`, `ProfileLevelProgress`, `CaptureFeedback`, `AsyncOperationFeedback`, `CaptureRewardsResourceList`, `CaptureRewardsList` e `GameScene` foram padronizados com os sufixos `.Component.tsx`, `.Stories.tsx`, `.Style.css` e `.Type.ts`, atualizando imports locais e exports. Os barrels desses diretórios ainda precisam ser migrados de `index.ts` para `Index.ts` com os imports de consumidores ajustados.
- **Página do jogo:** `GameScene` foi consolidado na página `Game`. O wrapper que apenas repassava `onLogout` foi eliminado; componente, story, estilo e tipo da implementação foram movidos para `Components/pages/Game`. A página passou a ser a composição que instancia `useGameController`, e `App` continua consumindo `Game` pela camada de páginas.
- **Inventário:** os helpers, hooks, tipos e barrel de `Systems/Inventory` foram padronizados para PascalCase. `InventoryStatus` e `UsePlayerInventoryState` foram extraídos para `UsePlayerInventory.Type.ts`; `InventoryScreen` importa o sistema pelo `Index.ts` explícito. Os helpers internos e o tipo `Inventory.Type.ts` foram atualizados e os caminhos antigos removidos. O barrel foi corrigido para exportar de `Inventory.Type`, sem referências residuais ao nome anterior.
- **Nomenclatura dos sistemas de gameplay:** os diretórios `Game`, `GameTabs`, `Authentication`, `AsyncOperation`, `PointOfInterest`, `Spawns`, `Digitamas` e `Player` tiveram hooks, helpers e barrels migrados para PascalCase com sufixos semânticos. Imports de consumidores foram atualizados para `Index.ts` explícito ou para o módulo específico. Tipos locais de `UsePointOfInterestScreen`, `UseSpawnTokens` e `UsePlayerMovement` foram extraídos para arquivos `.Type.ts`. Os helpers `requireRecord.helper.ts` e `requireString.helper.ts` em `Systems/Spawns` ainda aguardam revisão de uso e padronização.
- **Autenticação e logout:** os estados e ações de `useAppAuthentication` passaram a ser armazenados em `useAppAuthenticationStore`; o hook mantém somente restauração, renovação e listeners da sessão. `MainMenuScreen` consulta `clearSession` diretamente no store. `onLogout` foi removido de `MainMenuScreen`, `MenuLayer`, `SceneScreenLayers` e `Game`, incluindo stories, tipos e exports, e `App` monta `<Game />` sem callback. `MenuLayer/Index` também foi corrigido para exportar o componente existente `MenuLayer`.
- **Ações da coleção:** `useGamePlayerSession` deixou de criar e repassar `useGameCollection`. `Game` não passa mais `collection` para `SceneScreenLayers`; a tela `DigimonDetailsScreen` obtém as ações pelo hook `useDigimonDetailsAction`, que compõe `useGameCollection` com `dispatchDigimonDetailsAction`. Foram removidos `collection` dos contratos intermediários, a prop `onAction` de `DigimonDetailsScreen` e o tipo compartilhado `DigimonDetailsScreenProps`. O hook de dispatch tem arquivo próprio `UseDigimonDetailsAction.Hook.ts`; a tela ficou com 94 linhas.
- **Imports de stories:** corrigidos imports relativos com sufixo antigo `.component` nas stories de `SpeciesIdentity`, `WorldPointHeader` e `CaptureRewardsList`. A varredura estática dos 13 stories, 14 componentes e 15 barrels dos diretórios migrados não encontrou outros sufixos `.component`, `.stories`, `.style` ou `.type` nas referências examinadas.

- **Controller:** `useGameController` não achata mais os retornos dos hooks por spread. Expõe os grupos `location`, `cloudSession`, `player` e `world`, além do estado de loading e de mapa ativo. A navegação é consumida internamente pelo store Zustand e não faz mais parte do retorno do controller. `useGamePlayerSession` agrupa perfil e coleção; `DigimonCollectionScreen` consulta Digitamas diretamente pelo hook proprietário e não retorna mais um objeto de notificações; coleção e interações de mundo emitem eventos diretamente para o store global. `GameSceneController` foi removido: a página `Game` cria a única instância de `useGameController` e não repassa um objeto agregador. `useGameWorld` resolve o perfil diretamente pelo hook proprietário; o objeto completo deixou de atravessar `useGameController` e `useGameWorldSession`.
- **Notificações globais:** `useGameNotifications` mantém somente os listeners e a detecção de level-up. `usePlayerCollection` e `useGameWorldInteractions` consultam `useGameNotificationsStore` diretamente, removendo o callback `notifyGameEvent` dos contratos de coleção, sessão do mundo e controller.
- **Navegação global:** `useGameNavigationStore` centraliza tela ativa, destino de retorno e chave de transição; o controller reseta o store ao desmontar a sessão. `SceneScreenLayers`, `WorldOverlay`, `MenuLayer`, `MainMenuScreen`, `MenuOptions`, `DigimonCollectionScreen`, `DigimonDetailsScreen`, `InventoryScreen`, `DigitalEncyclopediaScreen`, `ResearchScreen`, `QuestsScreen` e `PlayerProfileScreen` consultam o store diretamente. As páginas não recebem callbacks globais de navegação; `MenuOptions` mantém somente o callback local de abrir logout. `DigitalEncyclopediaScreen`, `ResearchScreen` e `QuestsScreen` leem o estado de introdução e executam `markPageSeen` pelo hook de perfil, sem receber esses dados de `MenuLayer`. `MenuLayer` consulta somente a tela ativa; perfil e estado de introdução são obtidos pelos consumidores que os exibem. `useGameWorldInteractions` consulta `triggerTransition` no store, removendo o callback global de `useGameWorldSession`. `useGameCaptureFlow` executa retorno ao mapa pelo store, removendo `onReturnToMap` de `useGameWorldSession` e `useGameController`. `useGameCaptureFlow` também executa `triggerTransition` diretamente; `onTransition` saiu de `useGameWorldSession` e `useGameController`. A abertura da ficha do Digimon recém-capturado agora seleciona o ID e abre detalhes diretamente em `useGameCaptureFlow`; removido `onViewCapturedDigimon` e o handler sem outros consumidores em `useGameCollection`. `useGameController` seleciona apenas `activeGameScreen` e `reset`, em vez de assinar o estado completo de navegação. `WorldOverlay` e `useGameController` assinam apenas as ações/campos de navegação que consomem, sem observar o store completo. `DigimonDetailsScreen` também seleciona apenas `returnFromDetails`, sem assinar o estado completo. `InventoryScreen` também seleciona apenas `handleOpenMenu` do store de navegação. `ResearchScreen` seleciona apenas `handleOpenMenu`. `QuestsScreen` seleciona apenas `handleReturnToMap`. `PlayerProfileScreen` seleciona apenas `handleReturnToMap`; o retorno à ficha de amigo permanece local. `MainMenuScreen` seleciona apenas `handleReturnToMap`. `MenuOptions` seleciona somente as quatro ações de abertura de tela; o callback local de logout foi preservado. `SceneScreenLayers` seleciona somente `activeGameScreen`, `screenTransitionKey` e `completeTransition`. `DigimonCollectionScreen` seleciona somente `handleBackToMenu` e `openDetails`. `PointOfInterestScreen` e `DungeonScreen` selecionam apenas `triggerTransition`.
- **Camadas de jogo:** `GameSceneScreenLayers` e `GameSceneWorldLayers` recebem contratos específicos dos domínios consumidos, em vez do controller completo. Foram removidos os helpers de repasse `getGameMenuLayerProps` e `getGameWorldOverlayProps`.
- **Inventário:** `InventoryScreenTabs` foi removido; `InventoryScreen` compõe diretamente `GameSwipePages`. `useInventoryScreen` não recebe mais sete argumentos posicionais: lê inventário e perfil por seus hooks proprietários.
- **Overlay de requisições:** a prop `enabled` foi removida de `GameRequestOverlay`, pois o consumidor sempre passava `true`.
- **Amizades:** `PlayerFriendProfileContext` e `PlayerFriendsContext` foram removidos. O store Zustand `usePlayerFriendsStore` mantém somente o estado ocupado e as ações de amizade. Os dados remotos continuam no TanStack Query. Cinco helpers de ações de amizade foram consolidados em `executePlayerFriendAction`. `usePlayerFriendActions` consulta diretamente o store global de notificações para emitir feedback, sem acoplar callback de notificação ao store de amizade. `usePlayerProfileScreenStore` mantém apenas `selectedFriendId`, ordenação e visibilidade; registros de amigos continuam no TanStack Query. `FriendProfile` e `FriendProfileActions` limpam `selectedFriendId` pelo store, removendo o callback de retorno repassado por `ProfileTabs`.
- **Amizades:** `FriendProfileActions` recebe somente `friendshipId`, em vez do objeto `PlayerFriend` completo; a ação de remoção usa apenas esse identificador.
- **Enciclopédia:** `selectedSpeciesId` e sua ação pertencem a `useDigitalEncyclopediaStore`. `DigitalEncyclopediaScreenContent`, `DigitalEncyclopediaList` e `DigitalEncyclopediaDetail` consultam o store diretamente; os callbacks `onSelectSpecies` foram removidos das APIs intermediárias. O hook de tela limpa o store ao desmontar.
- **Inventário:** `InventoryItem` calcula a arte ou ícone de fallback uma única vez e reutiliza o mesmo nó para tabela e lista, removendo a duplicação do ramo visual.
- **Nomenclatura de tipos de hooks:** `captureMotion.type.ts`, `useDigimonDetailsCarousel.type.ts`, `useGameTabsSwipe.type.ts`, `useGameNotifications.type.ts` e `useSwipeGesture.type.ts` foram renomeados para `PascalCase`, com imports atualizados.
- **Módulos auxiliares do PlayerCloud:** o arquivo da classe `PlayerCloudRequestError` passou para `.error.ts`; os módulos `playerCloudPersistence`, `playerCloudSession`, `accessPointDatabase`, `accessPointRepository` e `playerFriendsRealtime` passaram a usar `.state.ts`. Os imports foram atualizados e a convenção foi registrada no `AGENTS.md`.
- **Validação:** guardas locais equivalentes foram substituídos por `isRecord`; foi criado `isIntegerRecord` para mapas de inteiros; `isDailyActivityStreak` foi extraído como type guard; validações de código e recompensas da captura foram separadas.
- **Tipos:** `StoredCapturedDigimon`, `StoredPlayerProfile` e `CaptureActionResult` foram movidos para arquivos `.type.ts` próprios.
- **Contratos previamente reduzidos:** no HEAD atual, `GameWorldOverlay` e `DigimonDetailsCarousel` recebem cinco props cada; `PlayerProfileFriendsTabs` recebe cinco props. Esses contratos foram revisados individualmente, não reduzidos por uma meta numérica.
- **Coleção:** `useDigimonCollectionScreen` lê a coleção do TanStack Query, normaliza os registros, obtém as preferências do perfil e consulta `DIGIMON_SPECIES` em seu próprio fluxo. Os IDs visíveis e o Digimon selecionado pertencem ao store Zustand `useDigimonCollectionStore`. `DigimonCollectionDigimonPage` seleciona o ID e abre detalhes diretamente pelos stores. `DigimonCollectionScreen` consulta `activeGameScreen` pelo Zustand e não recebe mais a prop intermediária `hidden` de `SceneScreenLayers`; `DigimonDetailsScreen` usa `navigateSelectedDigimon` para navegar entre os IDs visíveis. Foram removidos `onVisibleDigimonIdsChange`, `handleOpenFromCollection` e `handleNavigate` dos contratos intermediários. O store guarda somente IDs de interface; os registros remotos continuam no TanStack Query e o estado é limpo quando a sessão de jogo desmonta. `DigimonDetailsScreen` deriva os registros anterior/atual/próximo do cache TanStack Query e dos IDs no `useDigimonCollectionStore`; `SceneScreenLayers` recebe apenas as quatro ações de gameplay. `useGameCollection` mantém o registro selecionado internamente para executar essas ações, sem retornar registros às camadas intermediárias. `useGameCollection` abre detalhes diretamente pelo `useGameNavigationStore`; `openDetails` deixou de atravessar `useGamePlayerSession` e `useGameController`. O retorno após decomposição agora usa `returnFromDetails` diretamente no store; `useGamePlayerSession` não recebe callbacks de navegação. `useGameCollection` passou a compor `usePlayerCollection` internamente; `useGamePlayerSession` não repassa mais coleção e cinco operações por argumentos.
- **Ataques:** `DigimonAttacksSection` passou a parametrizar os modos `equipped` e `reference`. A Enciclopédia reutiliza o mesmo componente para ataques de referência e ataques catalogados, eliminando `DigitalEncyclopediaReferenceAttacks` e seus arquivos de tipo, story e export. A tabela compartilhada continua responsável somente pela apresentação dos dados normalizados.
- **Recompensas de captura:** `CaptureRewardsList` reutiliza `CaptureRewardsResourceList` para linhas de experiência e de recursos. `density="compact"` preserva espaçamento e truncamento específicos da experiência, eliminando o segundo JSX de label/valor e suas regras CSS duplicadas.
- **Primitivos do Design System:** `GameDataTable`, `GameDataTableEntry` e `GameListItem` foram renomeados para `DataGrid`, `DataGridEntry` e `ListItem`. Os três componentes não dependem de gameplay; diretórios, arquivos, tipos, exports, stories e classes CSS agora usam nomes genéricos. Consumidores atualizados: `DataView`, `InventoryItem`, `DigitamaCollectionList`, `InventoryCategory` e `FriendListItem`.
- **Controles do mapa:** `MainMenuButton` e `QuestsButton` foram consolidados em `MapActionButton`. Ícone, rótulo, posição e parada da propagação do evento são parâmetros semânticos; os dois wrappers antigos, seus tipos, stories e estilos foram removidos. `PlayerProfileButton` permanece separado porque consulta o perfil e apresenta nível, progresso de experiência e nome, não apenas um ícone de ação.
- **Seleções de mundo:** encontro, Access Point e Dungeon agora são armazenados em `useWorldInteractionStore`. `SceneWorldLayers` e `useGameController` leem essas seleções diretamente. `PointOfInterestScreen` e `DungeonScreen` consomem suas seleções, perfil e navegação diretamente; suas APIs não recebem dados nem callbacks de fechamento. O estado de salvamento do Access Point vem da mutation TanStack Query pertencente a `PointOfInterestScreen`. `SceneWorldLayers` recebe apenas os dados/ações de captura. `PointOfInterestScreen` executa a coleta e emite a notificação autoritativa diretamente, removendo o callback da página `Game`, `SceneWorldLayers` e `useGameWorldSession`. O store é limpo ao encerrar a sessão. `useGameCaptureFlow` e `useGameCaptureSuccess` limpam `selectedEncounter` diretamente pelo store; removidos `onClearEncounter`, `handleClearEncounter` e `useClearWorldInteractionSelection`.
- **Design System:** `GameDataTableEntry` não expõe mais as variantes de gameplay `inventory` e `digitama`; seu stylesheet de variantes foi removido. `GameListItem` também não expõe mais `inventory` ou `training-resource`: usa opções genéricas de apresentação (`leadingSize` e `density`), enquanto os estilos de inventário e treinamento pertencem aos consumidores. O stylesheet de variantes de `GameListItem` também foi removido.
- **GameCp removido:** o wrapper tinha apenas um `span` e um único consumidor, `DigimonDetailsHero`. O texto e o estilo do CP foram incorporados ao hero; componente, tipo, story, barrel e stylesheet separados foram excluídos.
- **Nomenclatura de listas:** `GameListGroup` foi renomeado para `CollapsibleListGroup` e `GameListGroups` para `GroupedList`, explicitando o comportamento do grupo individual e o papel do compositor. `GameDataView` foi atualizado e os diretórios/exports antigos removidos.
- **Nomenclatura de navegação:** `GameSwipePages`, `GameSwipeTabPanel` e `GameTabs` foram renomeados para `SwipePages`, `SwipeTabPanel` e `TabBar`. Os consumidores, tipos, stories, exports e classes CSS foram atualizados; `DigimonDetailsCarousel` usa `data-swipe-variant`. `ResearchScreen` deixou de passar `getKey`, `interactionState` e `targetIndex`, propriedades não declaradas nem consumidas por `SwipePages`.
- **Inventário de prefixos:** a árvore revisada contém 21 componentes `Game*` em `Components/Main/Game`. `Game` e `GameScene` são conceitos de domínio; os demais utilitários permanecem candidatos a renomeação por responsabilidade, sem remoção mecânica do prefixo.
- **Digitamas:** a apresentação local de cada Digitama é calculada diretamente no `renderItem` de `DigitamaCollectionList`; foi removida a função auxiliar de uso único.
- **Camada do mundo:** `selectedSpecies` e `capturedSpecies` deixaram de ser calculados/retornados por `useGameWorldSession` e passados separadamente para `GameSceneWorldLayers`; a camada resolve o catálogo usando os IDs de encontro e captura que já possui. A camada de captura recebe apenas `pendingSpeciesId` para a tela de sucesso; o registro completo `lastCapturedDigimon` permanece encapsulado no hook, que o usa para abrir os detalhes do Digimon.
- **Navegação do overlay:** `GameSceneWorldLayers` recebe `onNavigate` restrito aos destinos `menu`, `profile` e `quests`, conforme o contrato de `GameWorldOverlay`; não depende mais do tipo genérico do hook de navegação.
- **GameScreenLayout:** o contrato foi reduzido de 10 para 4 props explícitas (`children`, `tabs`, `controls`, `closeButton`). Camada, animações, estado de saída e gesto agora são atributos `data-*` repassados diretamente ao elemento; os 10 consumidores revisados foram migrados e não mantêm chamadas com a API antiga.
- **GameSceneWorldLayers:** o overlay de mapa foi movido para `GameScene`, que já possui mapa, notificações e navegação. A camada de telas de mundo deixou de encaminhar joystick, notificações, navegação e estado do mapa; seu contrato caiu de 6 para 2 props (`interactions` e `capture`), sem duplicar stores ou hooks. A story da camada também usa fixtures tipadas por `GameSceneWorldLayersProps`, com retornos válidos para recompensas e sem `as unknown`.
- **GameSceneScreenLayers:** `LevelUpModal` foi movido para `GameScene`, onde `isMapActive` e notificações já pertencem ao controller. A condição e a ordem de exibição foram preservadas; o contrato caiu de 6 para 4 props (`navigation`, `collection`, `capture`, `onLogout`).
- **Ordenação:** `GameListSortScreenOption` deixou de receber `directionLabel`, pois o texto é derivável de `sortDirection`. A opção resolve o rótulo localmente e ganhou stories para os estados ativo/ascendente e inativo/descendente.
- **Confirmação:** `GameConfirmationButtons` usa a presença de `onConfirm` para mostrar o botão; os modos redundantes `confirmType` e `showConfirm` foram removidos. O componente ganhou stories para os estados com confirmação e somente cancelamento.
- **Camada do mundo:** `GameSceneWorldLayers` recebe somente os sete membros de `interactions` que consome. A story agora declara explicitamente esses callbacks em vez de usar `Proxy` para criar valores padrão implícitos. A story de `GameSceneScreenLayers` também substitui `Proxy` por fixtures explícitas e remove o `notifyGameEvent` obsoleto. `GameSceneWorldLayers` também passou a declarar explicitamente os campos de captura, sem fallback dinâmico. A story da página `Game` agora usa um controller mínimo válido e demonstra o estado de erro de sessão; o fixture anterior `{ current: null }` quebrava durante o render.
- **Stories:** a árvore de código revisada contém 137 componentes e 137 stories, sem lacunas. A cobertura inclui estados de interação, variações visuais e fixtures explícitas.
- **Progresso de evolução:** `DigimonEvolutionProgress` agora usa o valor já limitado a 0–100 tanto na barra/atributo ARIA quanto no texto percentual, evitando discrepância para valores fora do intervalo.
- **Perfil:** a normalização de estatísticas armazenadas foi extraída de `readPlayerProfile` para `readPlayerProfileStatistics`, separando migrações legadas de `"None"` e contagens por campo do mapeamento geral do perfil. A lógica preserva a ordem de merge e a deduplicação condicional original.
- **Métricas do perfil:** `PlayerProfileMetricsList` e `getPlayerProfileMetricGroups` recebem agora um único `PlayerProfile`, em vez de cinco campos escalares. `PlayerProfileActivity` passa a fonte completa; a lista deriva dela apenas as métricas que exibe.
- **Controles de lista:** `InventoryScreenControls`, `DigitalEncyclopediaScreenControls` e `DigimonCollectionScreenControls` eram wrappers equivalentes de `ListViewControls` + `ListSortScreen`; a composição agora fica diretamente nas três páginas e os wrappers, tipos, stories e exports foram removidos. `FriendListControls` também foi removido: era um wrapper de uso único de `HeaderSearch` que apenas fornecia rótulos localizados; `FriendList` compõe o controle diretamente. As opções de ordenação permanecem junto dos respectivos domínios. `DigimonCollectionSearch` também foi removido: era um wrapper de uso único de `HeaderSearch`, e a tela de coleção agora configura diretamente os rótulos e o estado. `DigimonCollectionTabs` foi removido: apenas montava duas opções localizadas de `TabBar`; a configuração e as contagens agora pertencem a `DigimonCollectionScreen`.
- **Avaliação de IVs:** `DigimonDetailsEvaluation` passou a receber apenas `ivs`; calcula as estrelas e gera internamente o ID acessível. `DigimonDetailsScreenPage` deixou de montar os rótulos/valores dos três atributos e de passar duas propriedades derivadas.
- **Swipe de abas:** `useGameTabsSwipe` deixou de espalhar todo o retorno de `useSwipeGesture` e agora expõe apenas callbacks de ponteiro/navegação, `pageStyle` e `handleTransitionEnd`. `targetIndex` e `interactionState` não eram usados; `GameSwipeTabPanel` também deixou de passar props não declaradas por `GameSwipePages`.
- **Rótulo das abas:** `GameTabs` deriva `aria-label` dos rótulos das opções quando não recebe um rótulo específico. `GameSwipeTabPanel` deixou de repetir essa derivação; o inventário mantém seu rótulo acessível contextual.
- **Rótulos de ordenação:** `GameListSortScreen` permite omitir `sortMenuLabel` e usa o rótulo do botão como fallback. `PlayerFriendsSortButton` deixou de passar duas vezes o mesmo texto; o inventário preserva seu rótulo específico.
- **Enciclopédia — estado de ordenação:** `sortMethod` passou a pertencer ao `useDigitalEncyclopediaStore`. A página, o conteúdo e a lista deixaram de encaminhar essa propriedade entre níveis; `DigitalEncyclopediaList` consulta o store diretamente. `sortDirection` permanece local à tela.
- **Coleção — retorno do hook:** removidos `sortLabel` e `sortDirectionLabel`, que não tinham consumidores. O helper exclusivo `getDigimonCollectionSortLabel` também foi excluído.
- **Inventário — composição das abas:** `InventoryScreen` seleciona a lista de categorias correspondente à aba ativa. `InventoryScreenTabPage` recebe agora somente `categories` e `displayFormat`, em vez de quatro props.
- **Inventário — status:** `InventoryScreenStatus` só aceita `loading` ou `error`; a página não monta o componente quando o estado é `ready`. O ramo que retornava `null` foi removido.
- **Textos do inventário:** `GetInventoryItemTexts.Helper.ts` foi removido por ter um único consumidor e tratar somente o item `gift`. A tradução de `gift` foi incorporada a `getInventoryItemCategories`; demais itens preservam os textos declarados no catálogo.
- **DataView:** corrigido o tipo `SortedItemGroup` para importar de `SortedItemGroup.Type`; o caminho anterior `groupSortedItems.helper` não existia. Componente, tipo, story, stylesheet e barrel foram padronizados para PascalCase; os três consumidores agora importam por `DataView/Index`.
- **Nomenclatura:** nomes de arquivos dos diretórios da Enciclopédia, Inventário e `DataView` foram migrados para os sufixos PascalCase. Barrels diretamente envolvidos passaram a `Index.ts` e as referências foram atualizadas.
- **Friends — nomenclatura:** hooks, helpers, tipo de ações e barrel foram migrados para PascalCase com sufixos `.Hook`, `.Helper`, `.Type` e `Index.ts`. As importações internas foram atualizadas e nove consumidores passaram a importar explicitamente por `Helpers/Systems/Friends/Index`. A árvore completa do Git confirma que os 14 arquivos do diretório estão em PascalCase; os nomes antigos não permanecem.
- **Collection — nomenclatura e imports:** os helpers, hooks, tipos e o barrel foram migrados para PascalCase com sufixos `.Helper`, `.Hook`, `.Type` e `Index.ts`. Os consumidores diretos, inclusive PlayerCloud, Capture e DigimonDetails, tiveram imports atualizados. `StoredCapturedDigimon` e `StoredAttackReference` agora vivem em arquivos de tipo próprios, sem reexport pelos validadores. A varredura dos 18 arquivos do diretório confirmou que todos os nomes estão em PascalCase; referências antigas encontradas fora dele também foram corrigidas.
- **Collection — leitura compartilhada:** `UsePlayerCollectionData.Hook.ts` concentra a seleção de `collection` via TanStack Query e sua normalização por `readPlayerCollection`. `UsePlayerCollection`, `UseDigimonCollectionScreen` e `UseDigimonDetailsPages` reutilizam o hook, removendo três implementações repetidas do mesmo fluxo.
- **Collection — ações idempotentes:** `RunPlayerCollectionAction.Helper.ts` passou a executar o bloqueio de ações concorrentes, a chave de idempotência, a mutation e o feedback de decomposição. `UsePlayerCollection` mantém somente a composição dos callbacks por operação.
- **Ordenação do perfil:** `GetDigimonCollectionSortDefaultDirection.Helper.ts` agora é compartilhado por `readPlayerProfile` e pela tela da coleção, removendo a condição duplicada para direção padrão.
- **DataView — contrato de apresentação:** `description` foi removido de `DataViewItemPresentation` porque os consumidores existentes já usam `meta` como texto secundário. A renderização em lista consome esse campo diretamente; a Enciclopédia deixou de repetir o estágio em duas propriedades, e a apresentação da Coleção deixou de retornar campos antigos não consumidos (`ariaLabel`, `metaPosition` e `artworkEffect`).
- **Ordenação alfabética:** `getSortGroupInitialLabel` foi adicionado a `Systems/Sorting` para concentrar a regra localizada de inicial/fallback usada tanto pela Coleção quanto pela Enciclopédia.
- **Verificação estática:** os caminhos antigos de `DataView` e `InventoryScreenStatus` não existem mais; os novos arquivos e imports foram conferidos no HEAD. Os helpers `requireRecord` e `requireString` de Spawns seguem pendentes: não são exportados pelo barrel nem aparecem nos fluxos revisados, mas a busca global do GitHub foi incompleta, então não foram removidos.

### Inventário estrutural do snapshot histórico

| Medida                                                 | Resultado |
| ------------------------------------------------------ | --------: |
| Componentes em `src/Components`                        |       128 |
| Componentes em `src/DesignSystem`                      |         9 |
| Arquivos `.Type.ts` / `.type.ts` em `src/Components`   |       106 |
| Arquivos `.Type.ts` / `.type.ts` em `src/DesignSystem` |         9 |
| Arquivos TSX, incluindo stories                        |       277 |
| Folhas `.Style.css` / `.style.css`                     |       118 |
| Stories `.Stories.tsx` / `.stories.tsx`                |       137 |

Essas contagens descrevem o snapshot da auditoria inicial, não o HEAD revisado nesta atualização. Descrevem arquivos, não contratos efetivos de props. Não usar essa tabela como inventário ou ranking atual sem nova análise.

### Contexto e estado global

`PlayerFriendsContext` foi removido. O estado compartilhado de operações de amizade (`isBusy`), suas ações e o callback de notificação pertencem ao store Zustand `usePlayerFriendsStore`. O callback é registrado por `useGameNotifications` e limpo quando o hook desmonta. Os dados remotos de amizades continuam exclusivamente no cache do TanStack Query; o store não mantém cópias de amigos, pedidos ou perfis.

O único Context de React que permanece na árvore atual é `ModalPortalTarget.context.ts`, usado para localizar o destino de portal do Design System. Não foram introduzidos novos Contexts.

### Validação pendente

Os checks do GitHub consultados para o HEAD atual não retornaram verificações publicadas. `npm run format:check` e `npm run build` não foram executados: este ambiente não possui checkout local nem as dependências do repositório. A revisão estática confirmou os arquivos, contratos, referências dos renomes, remoção dos retornos não consumidos e estreitamento dos contratos de Inventário; isso não substitui build, formatação, testes ou validação visual. Não declarar esses itens como validados até que sejam executados.

---

## 1. Inventário técnico (snapshot inicial)

A análise combinou inventário de arquivos, TypeScript Compiler API, resolução dos tipos efetivos de props, leitura dos fluxos de composição e comparação estrutural de JSX.

| Medida                                        | Resultado |
| --------------------------------------------- | --------: |
| Arquivos `.component.tsx`                     |       157 |
| Componentes em `src/Components`               |       149 |
| Componentes em `src/DesignSystem`             |         8 |
| Arquivos TSX, incluindo stories               |       282 |
| Folhas `.style.css`                           |       122 |
| Arquivos `.type.ts`                           |       150 |
| Declarações JSX identificadas pelo TypeScript |       158 |
| Declarações com props                         |       143 |
| Declarações sem props                         |        15 |
| Componentes com 8 ou mais props               |        25 |

Distribuição dos contratos: 0 props: 15 componentes; 1: 21; 2: 33; 3: 16; 4: 16; 5: 12; 6: 13; 7: 7; 8: 6; 9: 4; 10: 5; 11: 1; 12: 2; 14: 4; 15: 1; 16: 1; 17: 1.

O compilador encontrou uma declaração JSX adicional em `DigimonArtwork.component.tsx`: o módulo contém `DigimonArtworkImage` e `DigimonArtwork`.

## 2. Bloqueio P0 (snapshot inicial)

### `GameCollectionLayer.component.tsx` está truncado

O arquivo no HEAD termina no meio de um atributo JSX, contém bytes inválidos para UTF-8 e não fecha a árvore JSX. O problema já está presente no commit `7cede090`.

Evidências:

- TypeScript acusa TS1490, TS17014, TS1127, TS1003 e TS1005 no arquivo.
- A leitura como ISO-8859 mostra o fim literal em `spe` seguido de bytes corrompidos; o arquivo possui 1.506 bytes.
- O diff do próprio commit `7cede090` termina no mesmo atributo incompleto.

**Impacto:** o build não compila. A redução de props desse commit não pode ser considerada entregue.

**Ação:** restaurar o componente completo, em UTF-8, em uma unidade isolada. Preservar o contrato atual durante essa restauração; redesenhar a responsabilidade de coleção em uma tarefa separada.

## 3. Controller de 88 propriedades (snapshot inicial; refatorado no HEAD atual)

`useGameController` agrega por spread navegação, sessão do jogador e mundo/captura. Seu retorno tem **88 propriedades**. Esse contrato inteiro é passado para:

- `GameSceneProps.controller`;
- `GameSceneScreenLayersProps.controller`;
- `GameSceneWorldLayersProps.controller`.

`GameScene` ainda cria cópias com `{ ...controller, profile }` para as duas camadas. Cada camada usa helpers para extrair pequenos subconjuntos. Isso não é uma fronteira estreita: é um objeto controlador com 88 propriedades atravessando componentes que não precisam conhecer todos esses domínios.

A propriedade de estado deve continuar única:

- `useGameNavigation` é dono da tela ativa e transições.
- `useGameCollection` é dono do Digimon selecionado, IDs visíveis e navegação entre detalhes. Ele é compartilhado com o mapa via `handleOpenFromMap`; não movê-lo para a tela de coleção nem instanciá-lo novamente.
- `useGameNotifications` é criado uma vez em `useGamePlayerSession` e possui toasts, level up e listeners. Não criar uma segunda instância nos componentes descendentes.
- `useGameWorldSession` agrega interações do mundo, mapa e captura.

**Diretriz:** contratos de composição separados por domínio, com somente os dados e callbacks consumidos por cada camada. Não substituir o objeto de 88 campos por outro objeto genérico `controller`, contexto ou manager; não duplicar hooks proprietários nem transformar callbacks do pai em estado global.

## 4. Prop drilling e estado global confirmados (snapshot inicial; revalidar antes de agir)

### Coleção

`7cede090` removeu coleção, Digitamas, catálogo e preferências de ordenação de `GameCollectionLayer`, mas o layer passou a ler esses dados e encaminhá-los a `DigimonCollectionScreen`. O repasse foi deslocado, não eliminado.

O consumidor da coleção deve ler:

- coleção: `usePlayerCloudState` + `readPlayerCollection`;
- Digitamas: `usePlayerDigitamas`;
- catálogo: `DIGIMON_SPECIES`;
- preferências: `usePlayerProfile`.

`onVisibleDigimonIdsChange` continua legítimo: ele atualiza os IDs visíveis mantidos pelo `useGameCollection`, compartilhado com o mapa. A seleção e as ações também permanecem no proprietário atual até que o controller seja reorganizado.

`DigimonCollectionScreenContent` recebe `digitamas`, `speciesById` e `collectionCount`; os dois primeiros são globais/estáticos e o terceiro é derivado da coleção. Props de swipe, estado local e seleção têm responsabilidades distintas e não devem ser removidos por contagem.

### Detalhes do Digimon

`DigimonDetailsScreen` lê `usePlayerProfile` e encaminha `digitalEnergy`, `speciesCodes`, `fieldCodes` e `attributeCodes` pelo carrossel para cada `DigimonDetailsScreenPage`, que os repassa a `DigimonEvolutionCard`.

São recursos globais repassados por três níveis. O consumidor da evolução deve obtê-los da fonte de verdade por hook coeso, sem quatro props na página/carrossel. Não criar cópias de estado.

### Inventário

`InventoryScreen` obtém `usePlayerInventory` e `usePlayerProfile`, mas envia sete argumentos posicionais a `useInventoryScreen`: itens, presentes, Digital Energy, Code Fragments e três mapas de códigos. O hook específico da tela deve ler inventário/perfil diretamente e manter locais os estados de aba, formato e ordenação. Não trocar os sete argumentos por um objeto de sete campos.

### Enciclopédia

`GameMenuLayer` importa `DIGIMON_SPECIES` e passa `speciesById` a `DigitalEncyclopediaScreen`, que o repassa a `useDigitalEncyclopedia` e ao conteúdo. O hook e os consumidores devem importar o catálogo diretamente.

### Overlay do mapa

`GameScene` só monta `GameSceneWorldLayers` depois que localização, sessão, mapa, pontos de interesse e loading estão prontos; antes disso, renderiza `LoadingScreen` diretamente. Mesmo assim, `GameWorldOverlay` recebe flags, erro, retry e conclusão e contém uma segunda ramificação de loading, inalcançável no fluxo atual.

`profileName` e `experience` também percorrem o overlay só para chegar a `PlayerProfileButton`, que pode ler o perfil diretamente. Toasts, joystick e callbacks de navegação pertencem ao proprietário atual: não criar uma segunda instância de notificações/navegação.

## 5. Componentes roteadores sem responsabilidade própria (snapshot inicial)

Dois componentes apenas escolhem um ramo e encaminham props:

- `PlayerProfileScreenTabContent` escolhe entre `PlayerProfileMeTab` e `PlayerProfileFriends`; o ramo "me" não recebe props.
- `PlayerProfileFriendsTabPage` escolhe lista, solicitações ou adicionar amigo, repassando até 14 props, embora cada ramo use somente um subconjunto.

Renderizar esses ramos diretamente no proprietário de cada `renderPage` elimina camadas de repasse. A `key` de reset da lista pode ficar diretamente no componente que deve ser remontado.

`GameMenuLayer` e `GameCaptureLayer` também fazem roteamento, mas têm responsabilidade de composição real. Seus contratos devem ser revisados por ramo; não devem receber um controller global.

## 6. Classificação dos 25 maiores contratos (snapshot inicial; não representa o HEAD atual)

**Revalidação no HEAD atual:** dos caminhos de tipo dessa tabela que continuam presentes, os 15 contratos encontrados declaram no máximo cinco props. Dez caminhos do snapshot não existem mais sob os nomes antigos e devem ser avaliados pelo componente sucessor, não tratados como violações atuais. As três camadas recentemente ajustadas declaram: `GameScreenLayout` (4), `GameSceneWorldLayers` (2) e `GameSceneScreenLayers` (4).

| Componente                         | Props | Diagnóstico                                                     |
| ---------------------------------- | ----: | --------------------------------------------------------------- |
| `GameWorldOverlay`                 |    17 | Remover loading inalcançável e perfil encaminhado ao botão      |
| `DigimonDetailsCarousel`           |    16 | Remover quatro recursos globais encaminhados às páginas         |
| `GameCollectionLayer`              |    15 | P0: arquivo truncado; restauração separada do redesenho         |
| `DigimonCollectionScreenContent`   |    14 | Remover catálogo/Digitamas globais; revisar contagem derivada   |
| `NameEditModal`                    |    14 | Manter: formulário controlado reutilizado por jogador e Digimon |
| `DigimonDetailsScreen`             |    14 | Remover recursos globais; preservar ações e interação           |
| `PlayerProfileFriendsTabPage`      |    14 | Remover switch-only e renderizar no dono das páginas            |
| `PlayerProfileFriendsTabs`         |    12 | Já lê amigos do cache; revisar apenas callbacks de fronteira    |
| `GameCaptureLayer`                 |    12 | Revisar estados mutuamente exclusivos e catálogo derivável      |
| `DigimonDetailsScreenPage`         |    11 | Remover quatro recursos globais repassados à evolução           |
| `GameListItem`                     |    10 | Revisar variantes de domínio expostas pelo Design System        |
| `DigimonEvolutionRequirement`      |    10 | Manter: disponibilidade, restrições, quantidade e ações         |
| `GameSwipeTabPanel`                |    10 | Manter: componente genérico de tabs e gestos                    |
| `PlayerProfileScreenTabContent`    |    10 | Remover switch-only e renderizar no dono das páginas            |
| `GameMenuLayer`                    |    10 | Revisar contrato por ramo e ações de navegação                  |
| `GameDataTableEntry`               |     9 | Revisar API duplicada de artwork/visual e variantes             |
| `GameSwipePages`                   |     9 | Manter: contrato genérico de páginas/transição                  |
| `DigitalEncyclopediaScreenContent` |     9 | Remover repasse do catálogo estático                            |
| `PlayerProfileFriends`             |     9 | Manter coordenação de perfil/ações; rever após remover wrapper  |
| `GameListControls`                 |     8 | Manter: controles genéricos já compartilhados                   |
| `DigimonCollectionScreen`          |     8 | Consumir coleção, Digitamas, catálogo e preferências na fonte   |
| `PlayerFriendProfileActions`       |     8 | Manter: operações de amizade/gift/remover/voltar                |
| `GameTransitionLayer`              |     8 | Remover `loadingFinished` redundante após loading concluído     |
| `CaptureScreenArena`               |     8 | Manter: refs, hitbox, movimento, imagem e pointer input         |
| `WorldPointScreen`                 |     8 | Manter: shell genérico de Access Point e Dungeon                |

## 7. Reutilização existente a preservar (snapshot inicial)

A comparação semântica encontrou abstrações boas que devem ser ampliadas, não substituídas:

- `WorldPointScreen` já compartilha a estrutura de Dungeon e Access Point. Os componentes de domínio permanecem separados porque Access Point possui cooldown, coleta e feedback assíncrono; Dungeon não.
- `GameDataView` já compartilha tabela/lista, grouping, keys e seleção entre coleção e enciclopédia.
- `GameListControls` já compartilha controles de coleção e enciclopédia.
- `GameSwipeTabPanel`, `GameSwipePages` e `GameScreenLayout` já são infraestrutura comum; props extensas refletem contratos genéricos.
- `NameEditModal` já é reutilizado para renomear jogador e Digimon; o contrato controlado e o slot de feedback são justificáveis.
- Perfil próprio e perfil de amigo já reutilizam `GameScreenContentPanel`, `GameScreenScrollArea`, `PlayerProfileIdentity` e `PlayerProfileLevelProgress`.
- `QuestsScreen` e `ResearchScreen` compartilham shell, introdução e `GameWorkInProgress`; Research possui tabs/gestos e Quests não. Não criar tela universal com flags.
- `DigimonSpeciesIdentity` e `DigimonEvolutionTarget` compartilham artwork/classificação, mas representam identidade editável e alvo selecionável; não fundir os componentes completos.

`GameListItem` e `GameDataTableEntry` têm layouts diferentes e devem continuar distintos. Revisar duplicação da entrada de artwork e nomes de domínio em variantes (`inventory`, `training-resource`, `digitama`) antes de definir uma API de apresentação genérica. Design System não deve conhecer regras de gameplay.

## 8. Estrutura e organização (snapshot inicial)

### Diretórios de componentes

Foram identificados 157 diretórios com componente. Há 141 diretórios descendentes de diretórios que também contêm um componente de topo:

- 133 diretórios sob `src/Components/Main/Game`, que também contém `Game.component.tsx`;
- 8 diretórios sob `src/Components/Main/Onboarding`, que também contém `Onboarding.component.tsx`.

Isso conflita com a regra acordada de manter diretórios de componentes irmãos. A raiz de cada área está atuando simultaneamente como componente e contêiner dos diretórios de seus filhos. A solução deve separar a entrada da área de seus componentes internos em uma migração controlada, atualizando imports, stories e exports. Não mover diretórios isolados aleatoriamente.

### Helpers

No snapshot inicial, a varredura TypeScript encontrou **16 arquivos `.helper.ts` com mais de uma função de topo**. A tabela abaixo preserva os nomes e as funções detectadas naquele snapshot. **Revalidação no HEAD atual:** os 16 arquivos foram conferidos novamente e cada um contém uma única função de topo; essa divisão não é mais uma pendência. `PlayerFriendAdd` também não mantém mais os handlers nomeados dentro do componente: envio e cópia foram extraídos para `usePlayerFriendAddSubmit` e `usePlayerFriendCodeCopy`, cada um em seu próprio arquivo. A story de `DigimonCollectionScreen` também passou a validar as props diretamente, sem cast para `unknown`.

| Arquivo                                                       | Funções detectadas                                                             |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `Digimon/createRandomDigimonStats.helper.ts`                  | `getRandomIV`, `createRandomDigimonStats`                                      |
| `Digimon/getDigimonAppraisalStars.helper.ts`                  | `normalizeIV`, `getDigimonAppraisalStars`                                      |
| `Digimon/getDigimonReferenceAttacks.helper.ts`                | `normalizeAttackName`, `getDigimonReferenceAttacks`                            |
| `Geo/reverseGeocodeCity.helper.ts`                            | `getPhotonCity`, `getNominatimCity`, `reverseGeocodeCity`                      |
| `Language/getTexts.helper.ts`                                 | `getTexts`, `getTextLocale`, `getTextLanguage`                                 |
| `Map/addSpawnTokenLayers.helper.ts`                           | `createRadius`, `addSpawnTokenLayers`                                          |
| `Spawns/normalizeSpawnPlayerEncounter.helper.ts`              | `isRecord`, `getAttackId`, `normalizeSpawnPlayerEncounter`                     |
| `Spawns/normalizeSpawnPlayerState.helper.ts`                  | `isRecord`, `normalizeSpawnPlayerState`                                        |
| `Systems/Capture/isCaptureActionResult.helper.ts`             | `isRecord`, `isCaptureCodeReward`, `isCaptureRewards`, `isCaptureActionResult` |
| `Systems/Collection/isCapturedDigimon.helper.ts`              | `isStoredAttackReference`, `isCapturedDigimon`                                 |
| `Systems/Collection/isDigimonDecomposeActionResult.helper.ts` | `isRecord`, `isDigimonDecomposeActionResult`                                   |
| `Systems/PlayerCloud/readPlayerInventoryItems.helper.ts`      | `isRecord`, `readPlayerInventoryItems`                                         |
| `Systems/Profile/getDailyActivityProgress.helper.ts`          | `getLocalDateKey`, `getDailyActivityProgress`                                  |
| `Systems/Profile/isPlayerDailyStreaks.helper.ts`              | `isDailyStreak`, `isPlayerDailyStreaks`                                        |
| `Systems/Profile/isPlayerProfileStatistics.helper.ts`         | `isValidAttribute`, `isCountRecord`, `isPlayerProfileStatistics`               |
| `Systems/Profile/normalizeDailyActivityStreak.helper.ts`      | `getDateKey`, `getPreviousDateKey`, `normalizeDailyActivityStreak`             |

A lista identifica funções nomeadas de topo. A divisão deve conferir exports, referências e funções internas antes de mover cada função para seu próprio arquivo; não criar API pública desnecessária.

### Tamanho e catálogos

- Nenhum arquivo `.component.tsx` excede 100 linhas neste snapshot.
- Uma folha CSS excede 100 linhas: `src/DesignSystem/Button/ButtonVariants.style.css` (116 linhas).
- Não foram encontrados arquivos `.tsx` em `src/GameData`; os catálogos estão em TypeScript.
- O limite de linhas não comprova responsabilidade única.

## 9. Ordem recomendada (snapshot inicial; reordenar após nova auditoria)

1. Restaurar compilação: reconstruir `GameCollectionLayer.component.tsx` completo e UTF-8, sem misturar redesenho do contrato.
2. Corrigir a fronteira do controller de 88 propriedades, preservando o dono de navegação, coleção, notificações e captura.
3. Eliminar prop drilling de dados globais/estáticos: coleção, inventário, catálogo da Enciclopédia e recursos de evolução.
4. Remover os dois roteadores sem responsabilidade própria de amigos e perfil.
5. Simplificar overlays/layers: loading inalcançável, perfil repassado ao botão, flag redundante de loading e contratos por ramo de captura/menu.
6. Separar os 16 arquivos de helpers, uma função por arquivo.
7. Resolver a fronteira das áreas Game e Onboarding com uma migração de diretórios controlada.
8. Revisar Design System: variantes de domínio, API de artwork e `ButtonVariants.style.css`.
9. Revalidar os demais componentes e registrar exceções justificadas.

Cada etapa deve ser subdividida em commits pequenos por responsabilidade. Essa ordem não permite juntar migração de diretórios, divisão de helpers e alterações de telas em um único commit.

## 10. Validação inicial do snapshot original

No HEAD analisado:

- `npm run format:check` falha em `GameCollectionLayer.component.tsx` e aponta formatação pendente em `GameMenuLayer.type.ts` e `getDigimonTrainingPanelData.helper.ts`.
- `npm run build` falha pelos erros de sintaxe/encoding em `GameCollectionLayer.component.tsx`.
- O `package.json` não possui scripts de lint ou testes; disponibiliza build, format, format:check, Vite e Storybook.
- Nenhum código foi alterado durante esta auditoria.

Esses resultados são o baseline do branch, não resultados de uma refatoração.

---

**Conclusão:** os problemas centrais não são os 25 contratos extensos isoladamente. O gargalo está no controller de 88 propriedades, no estado global repassado por camadas intermediárias, nos dois roteadores de amigos que apenas encaminham props, nas áreas que misturam componente raiz e contêiner de componentes filhos e nos helpers com funções independentes agrupadas. As abstrações genéricas existentes devem ser preservadas e utilizadas como base.
