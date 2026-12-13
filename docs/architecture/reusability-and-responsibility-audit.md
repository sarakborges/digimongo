# Auditoria de arquitetura, reutilização e responsabilidades

**Data da auditoria:** 2026-12-12  
**Repositório:** `sarakborges/digimongo`  
**Branch analisada:** `feature/server-authoritative-game-actions`  
**Commit analisado:** `3345b183e2912cb83b4036be6f690a94354bd301`  
**PR frontend:** [#48 — Move capture and Access Point actions to the backend](https://github.com/sarakborges/digimongo/pull/48)  
**PR backend relacionado:** [#11 — Move capture and Access Point rewards to the backend](https://github.com/sarakborges/digimongo-backend/pull/11)

Este documento registra as descobertas da revisão estática antes de qualquer refatoração. Não representa uma implementação nem autoriza merge, rebase ou deploy.

## 1. Objetivo e critério de revisão

A revisão considera reutilização como compartilhamento de **estrutura, comportamento, estado e responsabilidade**, e não apenas de JSX, classes CSS ou aparência.

Uma responsabilidade comum deve ter uma implementação coesa e um contrato reutilizável. Telas devem compor os sistemas existentes, sem reimplementar navegação, transições, feedback assíncrono, viewport, modais ou outros comportamentos transversais.

Princípios aplicados:

- Responsabilidade única: cada componente, hook, helper ou sistema tem uma razão clara para mudar.
- Reutilização: comportamentos com a mesma finalidade devem ser implementados uma vez e consumidos por diferentes fluxos.
- Fonte única de verdade: estados derivados não devem ser duplicados e sincronizados manualmente.
- Composição: telas compõem infraestrutura e componentes menores; não recriam infraestrutura.
- Separação de domínio e apresentação: regras de gameplay, orquestração, apresentação e integração externa permanecem em suas camadas.
- Documentação como contrato: o comportamento documentado deve corresponder ao comportamento implementado.

## 2. PRs em aberto

Consulta aos PRs dos repositórios frontend e backend em 2026-12-12:

- Frontend `digimongo`, [PR #48](https://github.com/sarakborges/digimongo/pull/48) — aberto. Migra captura, Access Points, coleção e Digitamas para ações autoritativas do backend.
- Backend `digimongo-backend`, [PR #11](https://github.com/sarakborges/digimongo-backend/pull/11) — aberto. Implementa ações de gameplay transacionais e restringe o PATCH de estado.

O PR frontend #48 declara dependência do backend #11. Não foram encontrados outros PRs abertos nesses dois repositórios na consulta realizada.

Os PRs #47, #46 e anteriores do frontend aparecem como fechados e merged; não devem ser tratados como trabalho ainda pendente sem nova evidência.

## 3. Descobertas prioritárias

### P0 — Infraestrutura de tela não compartilhada

**Evidência:**

- `Game.component.tsx` calcula a escala de 360×640 e implementa o palco do jogo.
- `GameScene` implementa `.game`, `.game-stage` e `.game-canvas`.
- `App.tsx` monta `PreAuthenticationOnboarding` e `Authentication` fora dessa infraestrutura.
- Welcome, Introduction Dialog e Authentication recriam seus próprios elementos raiz e posicionamento.
- `.game-screen-surface` compartilha somente o estilo de fundo; não compartilha a estrutura React, viewport ou escala.

**Impacto:** telas que pertencem à mesma experiência têm infraestrutura e comportamento de layout diferentes. A correção visual do fluxo de autenticação no PR #39 reutilizou o fundo, mas não criou um container compartilhado.

**Diretriz:** extrair um container de viewport/palco com dimensões, escala, posicionamento e estrutura comuns. O ponto de entrada deve fornecer esse container uma única vez para onboarding, autenticação e jogo. As telas devem compor seu conteúdo dentro dele.

Não duplicar o cálculo de escala em cada tela nem criar wrappers que apenas repassem props sem responsabilidade própria.

### P0 — Navegação e transições distribuídas entre fluxos

**Evidência:**

- O jogo possui `useGameNavigation` e `GameTransitionLayer`.
- O onboarding possui `useOnboardingFlow`, com controle próprio de etapa, overlay e conclusão de animação.
- Os fluxos não compartilham o mesmo mecanismo de transição.
- As telas possuem animações de entrada em folhas de estilo locais; há regras de animação reutilizadas indiretamente por importação de CSS de outra tela, como `main-menu-screen-enter` usada por Research e Quests.
- O ciclo de vida e a conclusão de animações não estão centralizados em um sistema comum.

**Impacto:** mudanças de comportamento de navegação/transição exigem alterações em implementações diferentes e podem produzir tempos, estados intermediários e tratamento de interrupção inconsistentes.

**Diretriz:** estabelecer um sistema de navegação/transição compartilhado, com contratos explícitos para destino, estado da transição, conclusão e cancelamento. As telas não devem implementar seu próprio mecanismo de fade/overlay/evento de fim quando a finalidade for a mesma.

A navegação deve permanecer separada das regras de domínio. Não transformar o sistema de transição em um controlador global que conheça detalhes de cada tela.

### P0 — Fluxo inicial de autenticação incompleto

**Evidência:**

- O fluxo documentado e implementado apresenta Welcome com somente a ação `CREATE NEW ACCOUNT`, depois Introduction Dialog e então Authentication.
- `AuthenticationForm` já contém ações de alternância entre login e cadastro.
- A tela inicial não reutiliza essas ações para permitir escolher login ou cadastro.
- O catálogo atual usa `Don't have an account?`, enquanto o requisito registrado pede `Don't have an account yet?`.

**Diretriz:** reutilizar as ações e contratos de autenticação existentes na entrada, sem criar botões equivalentes em paralelo. A tela de autenticação deve receber o modo inicial escolhido.

**Preservar:** a nomeação do jogador só ocorre depois de sessão autenticada e carregamento do perfil; se o perfil não tiver nome, abre diretamente o diálogo de nome. Não reintroduzir nomeação antes do login.

### P1 — Feedback de operações assíncronas duplicado

**Evidência:**

- `CaptureSuccessScreen` implementa spinner, mensagem de salvamento, alerta de erro e retry.
- `PointOfInterestRewardControls` implementa novamente spinner, mensagem, alerta e retry.
- As duas folhas de estilo repetem estrutura, dimensões e animação do spinner, mensagem e botão de retry.
- As diferenças de texto e ação são específicas do domínio, mas o padrão de feedback é o mesmo.

**Diretriz:** extrair um componente/sistema de feedback assíncrono reutilizável, parametrizado por estado, mensagem e ação. O componente de domínio continua responsável por decidir o que fazer no retry e quais ações mostrar após sucesso.

Não duplicar o ciclo visual de loading/erro/retry em cada operação.

### P1 — Componentes existentes não são reutilizados

**Evidência:**

- `PlayerProfileActivity` reimplementa apresentação de nível/progresso já existente em `PlayerProfileLevelProgress`.
- `PlayerProfileScreen` reimplementa a aba de amigos já representada por `PlayerProfileFriends`.

**Diretriz:** compor os componentes existentes quando a finalidade e o contrato forem compatíveis. Se houver diferenças legítimas, extrair a responsabilidade compartilhada em vez de manter duas implementações quase equivalentes.

### P1 — CSS compartilhado por dependência incidental

**Evidência:**

- Welcome e Authentication usam `.game-screen-surface`, cuja folha é importada pelo módulo Game.
- `PreAuthenticationOnboarding` depende de estilo `.onboarding` definido em outra área do onboarding.
- Research e Quests usam animação definida no CSS de Main Menu.
- Folhas de componentes de Collection importam estilos da antiga tela de coleção.
- Detalhes da Enciclopédia e seus subcomponentes importam folhas de outras telas.
- Há regras duplicadas para `.digital-encyclopedia-screen-entry` em duas folhas.

**Impacto:** o componente não declara de forma clara os estilos de que depende. Remover ou reorganizar uma tela pode quebrar outra sem relação direta.

**Diretriz:** estilos específicos devem pertencer ao componente que os utiliza. Estilos realmente compartilhados devem ter módulo compartilhado explícito, importado diretamente pelos consumidores. Remover regras antigas e duplicadas após confirmar todos os usos.

### P1 — Responsabilidade de domínio localizada no hook errado

**Evidência:** `usePlayerProfile` executa `collectPointOfInterestReward()` e chama a rota de interação de Access Point.

**Impacto:** o hook de perfil conhece e executa uma operação do domínio World/Access Point.

**Diretriz:** mover a operação para o sistema/hook responsável por World ou Access Points. O perfil deve expor e consumir o estado do jogador, não ser proprietário da ação de coleta de um ponto do mapa.

### P1 — Hook controlador e store com responsabilidades acumuladas

**Evidência:**

- `useGameController` compõe navegação, sessão do jogador, mundo, captura e estado de loading.
- `playerCloudStore.helper.ts` concentra leitura e normalização de estado remoto, configuração/token, listeners, inicialização, fila persistida, patch, retry e requisições de ações de gameplay.

**Impacto:** módulos centrais concentram múltiplos motivos para mudar e tornam mais difícil testar, compreender e substituir responsabilidades isoladamente.

**Diretriz:** manter os hooks de composição como orquestradores pequenos. Separar no cloud store responsabilidades coesas (sessão/autenticação, transporte/API, estado/cache e coordenação de persistência/ações) sem fragmentar funções que precisam permanecer transacionais ou coesas.

### P1 — Estado duplicado de cooldown

**Evidência:**

- `profile.pointOfInterestCooldowns` armazena cooldown retornado pelo servidor.
- `selectedPointOfInterest.cooldownUntil` mantém outra cópia.
- `localCooldownUntil` em `usePointOfInterestScreen` mantém outra cópia.
- O hook combina valores e atualiza estados pai/filho.

**Impacto:** múltiplas fontes de verdade e sincronização manual para um dado que deve vir do servidor.

**Diretriz:** manter o cooldown confirmado em uma única fonte de estado autoritativa. A tela pode derivar tempo restante para apresentação, sem persistir uma segunda cópia do timestamp.

### P1 — Persistência assíncrona escondida em helper de escrita local

**Evidência:** `writePlayerProfile.helper.ts` normaliza/grava perfil e dispara atualização remota com `void ...catch(...)`, sem devolver ao chamador a conclusão da persistência.

**Impacto:** um helper com nome de escrita local também dispara efeito remoto em background; chamadores não conseguem aguardar confirmação de uma operação que pode ser relevante para a interface.

**Diretriz:** separar normalização/escrita local de persistência remota. Operações que exigem confirmação devem expor Promise e propagar erro ao responsável pelo feedback.

### P1 — Listener global sem cleanup

**Evidência:** `initializePlayerCloudSession()` registra listener anônimo para `online`; `resetPlayerCloudSession()` não consegue removê-lo.

**Impacto:** inicializações repetidas podem acumular listeners.

**Diretriz:** guardar referência estável do callback e removê-la no reset/cleanup.

### P2 — Contratos de tipos permissivos ou não validados

**Evidência:**

- `PlayerCloudState.collection` usa `unknown[]`, embora seja consumido como coleção de Digimons.
- Há cast duplo de estado persistido para `PlayerProfile`.
- `performPlayerCloudAction<Result>` converte resposta genérica para `Result` sem validação específica do contrato de retorno.

**Diretriz:** tipar as estruturas de estado e as respostas de cada ação; validar dados externos antes de tratá-los como tipos internos. Evitar casts que apenas escondem divergência de contrato.

### P2 — Localização incompleta

**Evidência:**

- `PlayerProfileStreaks` contém texto literal `WEEKLY` e manipulação de label que presume formato específico.
- Componentes de atividade/progresso concatenam literal `XP`.
- `useGameCaptureSuccess` possui fallback literal em português para erro.

**Diretriz:** todo texto visível e acessível deve vir dos catálogos via `getTexts`; não concatenar fragmentos localizados nem usar fallback literal.

### P2 — Imports e organização

Foram observadas violações da ordem de imports definida em `AGENTS.md` em componentes como `CaptureSuccessRewards`, `GameScene`, `PlayerProfileIdentity`, `PlayerProfileScreen` e `Onboarding`.

**Diretriz:** corrigir nos arquivos tocados, sem criar uma alteração de formatação em massa desconectada da refatoração.

### P2 — Exceção de tamanho de componente desatualizada

Na árvore analisada havia 94 arquivos `.component.tsx`: 93 com até 100 linhas e um com 101 linhas (`GameSceneWorldLayers.component.tsx`). A exceção registrada no `AGENTS.md` menciona `GameSceneScreenLayers`, que não corresponde ao arquivo acima do limite.

**Diretriz:** reavaliar o arquivo real e corrigir a exceção documental. Não criar microcomponentes artificiais apenas para atingir contagem de linhas.

Na mesma revisão, os 107 arquivos `.style.css` estavam dentro do limite de 100 linhas.

### P2 — Documentação funcional desatualizada

**Evidência:**

- `README.md` descreve sessão anônima, embora o fluxo atual use autenticação por e-mail/senha.
- README descreve velocidade de 3 m/s, enquanto a constante atual do jogo é 100 m/s.
- README descreve alcance de 50 m, enquanto a constante atual é 80 m.
- README referencia imagem antiga `src/dorimon.webp`; a aplicação usa o asset público `/digimons/dorimon.png`.
- README descreve captura por pressão contínua e barra de progresso, divergindo do fluxo documentado atual.
- README aponta `Components/DesignSystem`, divergindo de `src/DesignSystem` e do `AGENTS.md`.
- README menciona `npm run test:dungeons`, mas o script não existe no `package.json` inspecionado.
- `docs/gameplay/onboarding.md` descreve o Welcome atual com apenas cadastro; precisa ser atualizado quando a escolha inicial de login/cadastro for alterada.
- O contrato de idempotência deve distinguir captura e Access Point: a documentação do Access Point exige `Idempotency-Key`; a rota de captura usa deduplicação por jogador/spawn no backend e não declara o mesmo cabeçalho como requisito do cliente.

**Diretriz:** atualizar documentos de arquitetura e gameplay junto às alterações correspondentes. Não alterar regras de gameplay apenas para fazer o código coincidir com documentação antiga sem confirmar a decisão funcional vigente.

## 4. Reimplementação necessária no PR frontend #48

O PR #48 contém uma mudança funcional importante: o backend passa a ser a autoridade para captura, recompensas, coleção, Digitamas e ações que consomem recursos. Essa direção deve ser preservada.

O que precisa ser refeito é a organização do frontend que atravessa essas operações e telas:

1. **Viewport comum (P0):** mover a infraestrutura de 360×640/escala para um container compartilhado e montar nele onboarding, autenticação e Game. Remover a implementação duplicada de viewport do Game.
2. **Navegação/transição comum (P0):** integrar transições do onboarding e do jogo em um sistema reutilizável. Preservar destinos e comportamento funcional; eliminar mecanismos paralelos.
3. **Entrada de autenticação (P0):** oferecer Sign in e “Don't have an account yet?” no fluxo inicial, reutilizando as ações existentes de AuthenticationForm. Atualizar o documento de onboarding.
4. **Feedback assíncrono (P1):** reutilizar a mesma apresentação de saving/error/retry para captura e Access Point. Manter as regras e callbacks de cada domínio.
5. **Composição de componentes existentes (P1):** remover reimplementações de progresso de nível e aba de amigos; consumir componentes existentes.
6. **Ownership de CSS (P1):** retirar importações incidentais entre telas e criar módulos compartilhados explícitos para superfícies/animações realmente comuns.
7. **Limites de domínio (P1):** retirar coleta de Access Point de `usePlayerProfile`; separar responsabilidades acumuladas no cloud store e no helper de perfil.
8. **Fonte única de estado (P1):** eliminar cópias locais/selecionadas do cooldown quando deriváveis do estado remoto.
9. **Ciclo de vida e contratos (P1/P2):** corrigir listener `online`, persistência fire-and-forget, casts e contratos genéricos não validados.
10. **Conformidade e documentação (P2):** localização, imports, exceção de linhas e README/documentação.

### O que deve ser preservado no PR #48

- Requests autenticadas e identificação do jogador pelo access token.
- Recompensas, custos, cooldowns, progressão e mutações calculados pelo backend.
- Respostas autoritativas do backend como fonte de estado.
- Uma única operação de captura e uma única operação de coleta por interação, conforme os contratos definidos.
- Feedback na própria tela existente, sem introduzir uma tela intermediária de loading.
- Ações de sucesso só aparecem após confirmação do backend; em erro, a tela permanece e permite retry.
- Nomeação do jogador exclusivamente após autenticação, quando o perfil não possui nome.

### Fora do escopo desta reimplementação

- Alterar regras de recompensa ou balanceamento sem requisito funcional.
- Reintroduzir persistência local como autoridade para coleção, Digitamas ou recompensas.
- Reescrever todas as telas individuais quando a correção pode ser feita na infraestrutura compartilhada.
- Fazer merge, rebase, force-push ou deploy sem solicitação explícita.

## 5. PR backend #11

O PR #11 é a dependência funcional do frontend #48 e implementa a autoridade de domínio no servidor. A auditoria de reutilização da interface não implica reescrever o backend inteiro.

Antes de integrar os PRs, revisar separadamente os contratos entre frontend e backend, em especial:

- Campos obrigatórios e respostas das ações.
- Idempotência da coleta de Access Point e deduplicação da captura.
- Resolução de usuário exclusivamente pelo access token.
- Transações e consistência do estado retornado.
- Documentação dos endpoints e restrições do PATCH de estado.

Nenhum problema de UI/viewport deve ser resolvido no backend.

## 6. Ordem recomendada de trabalho

1. Definir e documentar os contratos dos sistemas compartilhados: viewport, navegação/transição e feedback assíncrono.
2. Implementar viewport e montar os fluxos existentes dentro dele.
3. Integrar navegação/transições de onboarding e jogo.
4. Corrigir escolha inicial de autenticação e documentação do fluxo.
5. Extrair feedback assíncrono comum e reutilizar componentes de perfil já existentes.
6. Corrigir ownership de CSS e limites entre domínios.
7. Corrigir fonte única de estado, ciclo de vida, persistência e contratos de tipos.
8. Atualizar documentação funcional e técnica restante.
9. Validar cada unidade com Prettier, `npm run format:check` e `npm run build`, além das verificações aplicáveis.

Cada etapa deve ser pequena, revisável e registrada em commit próprio. Não misturar mudanças de UX, regras de backend e limpeza não relacionada no mesmo commit.

## 7. Limitações desta auditoria

Esta revisão foi estática, baseada na árvore e nos arquivos acessíveis no commit indicado, nas diretrizes `AGENTS.md`, nos documentos e nos metadados/diffs dos PRs. Não foram executados build, lint, testes, nem validação manual em navegador nesta etapa. As conclusões sobre comportamento dinâmico devem ser confirmadas durante a implementação e validação.

A auditoria não altera código de produto e não substitui uma revisão de segurança ou de regras transacionais do backend.

## 8. Revalidação do branch após o início da reimplementação

**Estado funcional revisado:** `63b5e2e1d0aae55d2157c5e5972e4a01d324a67b` em 2026-12-12. As observações das seções anteriores registram o snapshot originalmente auditado; os status abaixo são a atualização para o estado atual do PR #48.

### P0 — status

- **Viewport compartilhado — resolvido antes desta reimplementação.** `App.tsx` monta `PreAuthenticationOnboarding`, `Authentication` e `Game` dentro do mesmo `GameViewport`. A escala e o palco 360×640 estão concentrados em `Components/Global/GameViewport`; `Game` não recalcula nem monta um segundo viewport.
- **Transições compartilhadas — resolvido no commit `5fae39b0d8fe505226a3d8ef2622d7d26047d269`.** `useGameNavigation` e `useOnboardingFlow` consomem `useScreenTransition`; o overlay e a conclusão da animação são implementados por `Components/Global/ScreenTransition`. A animação de flash da captura permanece separada porque representa outro comportamento, não uma transição de tela.
- **Escolha inicial de autenticação — resolvido no commit `7e2f67c4497fa47fe471d8f05896fc7b07224d69`.** Welcome oferece Sign in e Create account, a escolha é preservada até Authentication, e o formulário existente continua responsável por autenticar e alternar os modos. O texto do alternador foi atualizado para “Don't have an account yet?”. Após logout, o modo inicial volta a Sign in.

A seleção do estágio de cada fluxo continua pertencendo ao domínio correspondente. O que foi centralizado é o comportamento transversal de transição, não uma máquina de estados global que precisaria conhecer as etapas específicas de onboarding e gameplay.

### P1/P2 — estado da revisão

Os demais itens da auditoria original não foram alterados pelos commits acima. Permanecem como pendências de revisão/implementação, mas precisam ser revalidados contra o HEAD antes de assumir que a evidência e os caminhos ainda são idênticos: feedback assíncrono, composição de componentes de perfil, ownership de CSS, limites entre domínios, cloud store, cooldown, persistência, listeners, contratos de tipos, localização, imports, limites de tamanho e documentação restante.

### Validação desta reimplementação

Os metadados do PR #48 confirmam que ele permanece aberto e aponta para o HEAD revisado. Não foram reportados status checks para os commits consultados. O ambiente desta execução não possui checkout local nem dependências instaladas; a tentativa de obter o repositório diretamente falhou por indisponibilidade de DNS. Portanto, `npm run format:check` e `npm run build` ainda não foram executados, e nenhum resultado foi presumido.

### P1 — revalidação e progresso

- **Feedback assíncrono de captura e Access Point — resolvido no commit `fec2e950ecb835eaceace1dd8e49f215efd6d03e`.** Ambos compõem `Components/Global/AsyncOperationFeedback` para estado de salvamento, spinner, mensagem de erro e retry. Textos, callbacks, ações de sucesso e regras de domínio continuam nos consumidores.
- **Progresso de nível e aba Friends do perfil — resolvido no commit desta atualização.** `PlayerProfileActivity` compõe `PlayerProfileLevelProgress`; `PlayerProfileScreen` compõe `PlayerProfileFriends`. Os estilos repetidos foram removidos das telas consumidoras e a classe da aba Friends foi escopada ao componente.

Os demais itens P1/P2 permanecem pendentes de revalidação no HEAD: ownership de CSS entre telas, fronteiras de domínio, responsabilidades do cloud store, fonte de verdade do cooldown, persistência assíncrona, lifecycle dos listeners, validação dos contratos de tipos, localização, ordenação de imports e atualização documental. Não assumir que o código atual mantém todos os detalhes do snapshot inicial.

A validação local continua indisponível neste ambiente: não há checkout do repositório nem dependências instaladas; `npm run format:check` e `npm run build` não foram executados. Nenhum status check foi informado pelo GitHub para o commit de feedback assíncrono.

## 9. Revalidação após as refatorações

**HEAD revisado:** `8d414899e173c054a711e61e36c3aec7746808a9`  
**Data:** 2026-12-12  
**PR:** [Frontend #48](https://github.com/sarakborges/digimongo/pull/48), ainda aberto e mergeável.  
**Dependência:** [Backend #11](https://github.com/sarakborges/digimongo-backend/pull/11), ainda aberto.

As seções 3 a 8 preservam o diagnóstico histórico do snapshot original. Esta seção substitui os status parciais registrados anteriormente e descreve o estado atual.

### P0 — concluído

- **Viewport compartilhado:** já existia no branch antes da reimplementação. `App.tsx` monta onboarding pré-autenticação, Authentication e Game dentro de `GameViewport`; não foi criado um segundo cálculo de escala no Game.
- **Transições compartilhadas:** `useScreenTransition` centraliza a chave, o disparo e a conclusão; `ScreenTransition` centraliza o overlay/animação. `useGameNavigation` e `useOnboardingFlow` consomem o mesmo comportamento. O flash da captura permanece separado porque não é uma transição de tela.
- **Escolha inicial de autenticação:** Welcome permite Sign in e Create account; a escolha segue para `Authentication.initialMode`. O formulário existente continua responsável pelas operações de login/cadastro. Logout reabre em Sign in.

### P1 — concluído

- **Feedback assíncrono:** captura e Access Point usam `AsyncOperationFeedback` para saving, erro e retry. As mensagens e os callbacks continuam específicos dos seus domínios.
- **Reutilização no perfil:** `PlayerProfileActivity` compõe `PlayerProfileLevelProgress`; `PlayerProfileScreen` compõe `PlayerProfileFriends`.
- **Ownership de CSS:** superfície e animação comuns estão em `src/Assets/gameScreenSurface.css`. O onboarding pré-autenticação importa seu estilo raiz diretamente. Research e Quests não dependem mais do CSS do Main Menu. Collection e Digital Encyclopedia passaram a manter seus estilos nos componentes consumidores; as folhas obsoletas/duplicadas foram removidas.
- **Fronteira Profile/World:** a coleta de Access Point foi movida de `usePlayerProfile` para o helper do sistema World.
- **Cooldown:** o timestamp confirmado permanece em `profile.pointOfInterestCooldowns[pointId]`. A tela deriva somente o tempo restante; não mantém cópia local ou no objeto selecionado.
- **Persistência explícita:** `writePlayerProfile` valida/normaliza sem realizar I/O. `persistPlayerProfile` expõe a Promise; os chamadores relevantes aguardam o resultado e tratam falhas.
- **Listener de rede:** o listener `online` tem referência estável e é removido no reset da sessão.
- **Concorrência entre sessões:** o commit `8d414899e173c054a711e61e36c3aec7746808a9` adiciona versão de sessão à fila de persistência e às operações de leitura/ação. Um PATCH antigo que falha após logout não pode reintroduzir dados na fila nova; uma resposta tardia de inicialização ou de ação não pode substituir o estado da sessão atual.
- **Separação do cloud store:** transporte HTTP e coordenação de persistência foram extraídos para `requestPlayerCloud.helper.ts` e `playerCloudPersistence.helper.ts`. O store continua sendo a fachada de estado/cache da sessão e coordena normalização, listeners e ações.

### P2 — concluído ou parcialmente concluído

- **Validação de dados externos:** o estado remoto valida perfil, coleção, Digitamas e encontros; a normalização de spawns descarta entradas inválidas individualmente e preserva dismissals válidos. A resposta comum de ação precisa conter estado válido. Captura e Access Point também validam seus campos específicos (`digimon/rewards/replayed` e `cooldownUntil`).
- **Respostas de outras ações:** decomposição, Power Up e alteração de apelido consomem o estado autoritativo retornado e não dependem de um payload específico adicional na interface atual. Caso a UI passe a consumir dados de recompensa/custo individuais, criar validadores específicos para essas respostas antes de usá-las.
- **Localização identificada na auditoria:** WEEKLY foi separado do nome da streak e XP passou a usar uma mensagem parametrizada. O fallback de erro de captura usa `getTexts`.
- **Composição de camadas:** `GameSceneWorldLayers` foi reduzido a uma raiz de composição, usando helpers para montar as props das camadas de World, POI e Capture. Isso removeu a exceção de 101 linhas identificada originalmente nesse arquivo.
- **Imports e formatação:** os arquivos alterados foram formatados com Prettier 3.10.2 e o plugin de ordenação de imports 6.0.2, conforme o `.prettierrc.js` do projeto.
- **Documentação:** README e onboarding foram atualizados para autenticação por e-mail/senha, escolha inicial de modo e comportamento de mapa/captura correspondente ao código atual.

### Pendências e limites desta revisão

1. **Cloud store:** responsabilidades de transporte e fila foram separadas, mas `playerCloudStore.helper.ts` ainda mantém a fachada de sessão, cache normalizado, listeners e coordenação das ações. Não dividir mais apenas para reduzir linhas; qualquer nova extração deve representar uma responsabilidade independente e um contrato usado por mais de um consumidor ou que possa ser alterado/testado isoladamente.
2. **Contrato backend #11:** antes de integrar, revisar em conjunto as respostas e transações de captura, Access Point, decompose e power-up, resolução de usuário pelo access token e idempotência. A refatoração frontend não substitui essa revisão.
3. **Verificação funcional em navegador:** build e formatação passaram, mas esta etapa não incluiu teste manual de todos os fluxos em dispositivo/navegador.
4. **Testes automatizados:** o repositório não tem script de testes configurado no `package.json`; não foi criada infraestrutura de testes nesta etapa.

### Validação no HEAD revisado

O CI do commit `8d414899e173c054a711e61e36c3aec7746808a9` concluiu com sucesso os dois jobs disponíveis:

- `Production build`: success.
- `Prettier check`: success.

O PR #48 permanece aberto e marcado como mergeável. Nenhum merge, rebase, force-push ou deploy foi realizado.

## 10. Auditoria integral do repositório

**HEAD revisado:** `42112c1b479fe840d522e47452a5ca8e69147a9b`  
**Data:** 2026-12-12  
**Base normativa:** `AGENTS.md`, documentação de arquitetura, documentos de gameplay, pesquisa e contratos do backend #11.  
**Escopo estático:** 641 arquivos rastreados; 465 arquivos TypeScript em `src`, incluindo 98 componentes e 105 folhas CSS. A revisão cobriu os contratos dos fluxos de onboarding, captura, spawns, Access Points, perfil, coleção, persistência e ações do jogador.

Esta seção atualiza e corrige afirmações das seções anteriores que não correspondem mais ao HEAD. A revisão foi feita contra os arquivos da branch e os arquivos alterados pelo backend #11. Não houve execução de navegador ou teste automatizado nesta etapa.

### P0 — bloqueador de inicialização: catálogo de espécies lança exceção

**Evidência:**

- `src/Helpers/Digimon/createInTrainingSpecies.helper.ts` rejeita `definition.fields.length === 0` e lança `TypeError`.
- Todas as 21 espécies cadastradas passam por essa fábrica.
- Nove espécies declaram `fields: []`, entre elas Budmon, Chocomon, Dorimon, Gummymon, Minomon, Pokomon, Tanemon, Tunomon e Yarmon.
- `src/GameData/Digimon/index.ts` importa estaticamente o catálogo completo. `src/Constants/Digimon.constants.ts` reexporta esse catálogo, e o caminho de composição do Game importa `DIGIMON_SPECIES`.

**Impacto:** a avaliação do módulo da primeira espécie importada, Budmon, executa a fábrica e lança uma exceção antes da inicialização do React. O build TypeScript/Vite não detecta esse erro de avaliação em runtime. O contrato de catálogo documenta que espécies sem Field devem manter a lista vazia; a validação atual contradiz esse contrato.

**Correção necessária:** permitir uma lista de Fields vazia e continuar rejeitando valores vazios/inválidos quando houver entradas. Preservar `attribute: 'None'` como dado distinto de Field. Adicionar uma verificação de inicialização/importação no conjunto de validações automatizadas quando houver infraestrutura adequada.

### P1 — fluxo pré-autenticação não reutiliza o sistema de transição

**Evidência:**

- `App.tsx` apresenta `PreAuthenticationOnboarding` antes de Authentication.
- `PreAuthenticationOnboarding.component.tsx` mantém sua própria etapa com `useState` e alterna Welcome/IntroductionDialog sem consumir `useOnboardingFlow`, `useScreenTransition` ou `ScreenTransition`.
- `Onboarding.component.tsx`, usado para a nomeação do perfil depois da autenticação, consome `useOnboardingFlow` e `ScreenTransition`.
- O pré-onboarding importa `./Onboarding.style.css` diretamente, embora esse estilo pertença ao componente vizinho `Onboarding`. O arquivo também não tem diretório, folha de estilo e barrel próprios conforme a estrutura de componentes do `AGENTS.md`.

**Impacto:** o fluxo pré-autenticação efetivamente apresentado ao jogador tem implementação de estado/transição distinta e dependência de CSS de outra tela. A afirmação da seção 9 de que o pré-onboarding importa estilo próprio e consome o sistema de transição compartilhado está incorreta.

**Diretriz:** compartilhar a infraestrutura de transição com o fluxo pré-autenticação e manter as etapas específicas de autenticação em seu domínio. Mover o componente para diretório próprio e declarar explicitamente o estilo que possui ou extrair o estilo de raiz para um módulo compartilhado real. Não duplicar a máquina inteira de onboarding nem criar wrappers sem responsabilidade.

### P1 — feedback de recompensa de Access Point não corresponde à especificação

**Evidência:**

- `docs/gameplay/access-points.md` determina que a resposta inclua estado, recompensas e `cooldownUntil`, e que a interface apresente a recompensa ao jogador.
- O backend #11 retorna `state`, `rewards`, `cooldownUntil` e `replayed`.
- `collectPointOfInterestReward.helper.ts` valida `cooldownUntil`, mas retorna `void` e não propaga os campos de recompensa.
- `PointOfInterestScreen` e `PointOfInterestRewardControls` exibem saving/erro/retry, botão de coleta e cooldown. Não há apresentação dos valores de XP ou Digital Energy recebidos.

**Impacto:** o estado do perfil é atualizado, mas os detalhes da recompensa concedida não são apresentados conforme o contrato escrito.

**Diretriz:** preservar a única requisição e o estado autoritativo do servidor; propagar o resultado validado da ação até a interface e apresentar as recompensas previstas, sem recalculá-las no frontend. Alternativamente, se a decisão de produto for mostrar somente o saldo atualizado no perfil, atualizar a documentação para não prometer um resumo de recompensa.

### P2 — erros remotos ignoram a localização da interface

**Evidência:**

- `requestPlayerCloud.helper.ts` lê `message` ou `error` da resposta HTTP e os inclui literalmente no `Error` lançado.
- As operações de captura e Access Point repassam `error.message` ao `AsyncOperationFeedback`, que o apresenta diretamente.
- O backend #11 devolve mensagens de domínio em português, enquanto o catálogo da interface pode estar em outro idioma. A própria requisição também cria mensagens literais em inglês/português para algumas falhas de sessão/rede.

**Impacto:** o texto visível depende do idioma usado pelo servidor ou do idioma incidental da mensagem técnica, em vez de seguir o catálogo ativo.

**Diretriz:** mapear códigos/status de erro para chaves de `getTexts` no cliente. Não mostrar mensagens técnicas ou texto arbitrário do backend diretamente ao jogador. Manter detalhes técnicos em logging.

### P2 — documentação funcional e README divergentes

**README.md**

- O link da pesquisa de dungeons aponta para `docs/research/pokemon-go-dungeon-placement.md`; o arquivo existente é `docs/research/dungeon-placement.md`.
- A descrição do minigame afirma que há limite de tempo configurável por espécie. `docs/gameplay/digimon-capture.md` e a implementação definem que não há cronômetro ou limite de tempo.
- Falta um link para `docs/gameplay/access-points.md` na lista de documentos de gameplay.

**docs/research/pokemon-go-spawn-system.md**

- A seção “Protótipo atual do Digimongo” ainda descreve oito tokens gerados no cliente num disco de 50 m, sem backend, persistência ou sincronização.
- As seções atuais de `docs/gameplay/spawn-system.md` e o backend descrevem spawn points persistentes, instâncias no PostgreSQL e resolução no servidor.

A seção antiga deve ser marcada como histórico de protótipo ou substituída pelo estado atual; não pode permanecer como descrição do sistema em produção.

**docs/research/dungeon-placement.md**

- Atribui a importação de Access Points a `scripts/import-pois.mjs`, arquivo que não existe no frontend atual; a importação está no backend.
- Menciona `npm run test:dungeons`, script ausente no `package.json`.
- O gerador frontend efetivamente existente é `scripts/generate-dungeons.mjs`, que lê e grava GeoJSON local e aceita `--input` e `--output`.

**docs/gameplay/digimon-collection.md**

- Seções antigas dizem que preferências de ordenação e apelidos são salvos em `localStorage` (`digimongo_profile` e `digimongo_collection`), enquanto a seção 7 e a implementação atual definem `players.state` no backend como fonte de verdade.
- A seção de atributo classifica Dorimon como `Free`, enquanto a fábrica de espécies atual e o catálogo In-Training definem `attribute: 'None'` para essas espécies.
- Atualizar as descrições antigas sem remover a compatibilidade de leitura que ainda seja realmente necessária.

**docs/gameplay/digimon-capture.md e docs/gameplay/digimon-progression.md**

- As seções iniciais descrevem Codes de atributo e de Field/família como recompensas atuais.
- O contrato atualmente implementado pelo backend e apresentado pela tela de recompensa é: 1 Species Code, 1–2 Code Fragments por espécie, 100 Digital Energy e recompensas de XP/Pattern definidas no servidor. Não há campos de recompensa de atributo ou Field no contrato `CaptureRewards`.
- As seções históricas devem ser marcadas explicitamente como proposta/futuro ou atualizadas para não contradizer a seção de estado implementado.

**docs/gameplay/spawn-system.md**

- Há um erro de digitação no primeiro parágrafo (`inalterados.s`).
- A descrição atual do backend/PostgreSQL está alinhada em linhas gerais com a implementação.

**Este documento de auditoria**

- A seção 9 registra HEAD `8d414899...`, anterior ao HEAD desta revisão.
- A seção 9 descreve incorretamente o CSS do pré-onboarding como próprio e não identifica que o fluxo pré-autenticação não consome a transição compartilhada.
- Esta seção 10 prevalece para esses itens.

### P2 — regras de CI e validação

**Verificado:**

- `package.json` disponibiliza build, Prettier e scripts de geração/piloto; não há scripts de teste ou lint.
- `.github/workflows/ci.yml` executa somente `npm run format:check` e `npm run build`.
- O CI confirma compilação e formatação, mas não executa a aplicação, não importa o catálogo num processo de smoke test e não percorre fluxos no navegador.

**Impacto:** o erro de avaliação de módulo em P0 pode passar pelo CI existente. Não há proteção automatizada de inicialização nem testes de integração dos contratos no frontend.

**Diretriz:** incluir um smoke test de importação do catálogo e testes dos contratos de normalização/ações quando a estratégia de testes for definida. A validação de browser continua necessária para GPS, MapLibre, gestos, transições e ações assíncronas.

### Estrutura e conformidade — itens confirmados

- Os 98 arquivos `.component.tsx` e as 105 folhas `.css` estão abaixo do limite de 100 linhas do `AGENTS.md`.
- Não foi encontrado `any` nem `export default` nos 98 componentes.
- Não foram encontrados seletores BEM com `__` ou `--` nas folhas CSS revisadas.
- As convenções de nomes e diretórios de Helpers, hooks, Types, Constants e GameData estão alinhadas em geral com o `AGENTS.md`.
- A exceção de tamanho antiga para `GameSceneScreenLayers` está desatualizada: o componente está abaixo do limite.
- Cinco componentes não têm folha CSS própria; quatro são módulos de composição sem estilo exclusivo e não precisam de arquivos vazios. O desvio real identificado é `PreAuthenticationOnboarding`, que usa CSS pertencente a outra tela e não tem diretório próprio.
- Há sete folhas CSS auxiliares sem componente homônimo. Elas exigem revisão de ownership dos consumidores antes de qualquer remoção; não foram classificadas automaticamente como violações, pois podem representar estilos compartilhados de subpartes.

### PR backend #11 — contratos revisados

A revisão dos endpoints e dos consumidores frontend confirmou, para os fluxos analisados:

- O jogador é identificado no servidor pelo access token; o frontend não envia `playerId`.
- Captura usa uma única chamada com `spawnId` e `noErrors`; a deduplicação é por jogador/spawn no backend, sem exigir `Idempotency-Key` na captura.
- Access Point usa uma única chamada com `accessPointId` e `Idempotency-Key`; cooldown, distância, recompensas e state são resolvidos no backend.
- Decompose e Power Up usam ações autenticadas com chave de idempotência; custo, remoção, consumo de recursos e mudança de level são transacionais no servidor.
- Alteração de nickname modifica somente o nickname da instância.
- `PATCH /api/players/state` está restrito a preferências editáveis; coleção, Digitamas, spawn state e recompensas não são aceitos por esse endpoint.
- A validação de presença e alcance usa registro recente (45 segundos) e raio de 80 m. O frontend envia a localização em intervalo compatível.

A comparação de contratos não identificou divergência de payload para as ações acima. A apresentação da recompensa de Access Point e a localização de mensagens de erro permanecem pendências do frontend.

### Estado da revisão e validação

- Frontend PR #48: aberto, branch revisada no HEAD indicado.
- Backend PR #11: aberto e continua sendo dependência do frontend.
- O CI consultado para o HEAD `42112c1` concluiu com sucesso os jobs disponíveis de `Production build` e `Prettier check`. Isso não equivale a validação funcional em runtime.
- Nenhum teste automatizado ou browser smoke test foi executado nesta auditoria.
- Nenhum merge, rebase, force-push ou deploy foi realizado.

### Ordem recomendada de correção

1. Corrigir a validação de Fields vazios e adicionar proteção de inicialização do catálogo.
2. Corrigir o fluxo pré-autenticação para compartilhar a transição e dar ownership claro ao CSS.
3. Fazer a UI de Access Point consumir e apresentar as recompensas validadas.
4. Localizar mensagens de erro do servidor no cliente.
5. Atualizar README, documentos de captura/progressão/coleção, pesquisa de spawn e dungeon, e este histórico de auditoria.
6. Fortalecer CI com smoke test de módulos e, quando acordado, testes de contrato e validação funcional de navegador.

## 11. Resultado das correções após a auditoria integral

**HEAD revisado:** `f724cce8e5d4167cb5c22fba77f622c10a1dc6b6`  
**Data:** 2026-12-12  
**PR frontend:** #48, aberto e mergeável.  
**PR backend:** #11, aberto e mergeável.

Esta seção atualiza o estado dos achados da seção 10. Os itens abaixo deixam de ser pendências abertas quando marcados como resolvidos.

### P0 — resolvido

- **Fields vazios no catálogo:** commit `db31d41b7991fac5fc11d40d64675679ca223de2`. `createInTrainingSpecies` aceita `fields: []`, em conformidade com as nove espécies que não declaram Field. Entradas vazias dentro de uma lista com valores continuam sendo rejeitadas. O atributo `None` permanece independente de Field.

### P1 — resolvido

- **Transição do pré-onboarding:** commits `e24255dd82b37ec363f893cc8ceed0999d429139` e `956b67cd9e453844a4e90c7785c36858f068c717`. O fluxo pré-autenticação consome `useScreenTransition` e `ScreenTransition`, preservando as escolhas Sign in/Create account e o destino após o diálogo. O componente foi movido para `PreAuthenticationOnboarding/`.
- **Container e ownership de CSS do onboarding:** `OnboardingFrame` centraliza a raiz visual e importa sua própria folha de estilos. Onboarding de nome e pré-onboarding compõem o mesmo container, sem importar CSS da tela vizinha. `Onboarding.style.css` e o arquivo antigo de pré-onboarding foram removidos.
- **Recompensas de Access Point:** commits `25a1e157fe6af12fa6f105631c5e1ad369e554bb` e `706cedcbae4285838e1ffdfb534d38a90da41cf8`. Foi criado o contrato tipado `AccessPointInteractionResult`; o helper valida `cooldownUntil), XP base, bônus diário e Digital Energy. A resposta é propagada até o controle visual, que apresenta somente valores confirmados pelo servidor. O estado remoto do jogador continua sendo a fonte de verdade do cooldown.
- **Localização de erros de gameplay:** commit `f724cce8e5d4167cb5c22fba77f622c10a1dc6b6`. Captura e Access Point apresentam as mensagens `GAME_CAPTURE_SAVE_ERROR` e `GAME_POI_SAVE_ERROR` do catálogo. Os detalhes técnicos continuam no log, mas as mensagens internas do servidor não são mais exibidas diretamente ao jogador.

### Documentação atualizada

- README: link para `dungeon-placement.md`, minigame sem cronômetro e referência de Access Points — commit `d9fafc375e868093c9f430852130b384d1132368`.
- Captura e progressão: recompensas documentadas conforme o contrato real (Species Code, Code Fragments, Energy, XP e Pattern); materiais de atributo/Field identificados como futuros — commits `68fe9879040910c39f30284736c36984b6b94b82` e `b466b530f004f67fbb00c7f15c021f26293df84a`.
- Coleção: fonte de verdade remota, persistência de nickname/ordenação e atributo atual de Dorimon alinhados — commit `774966a330f5b6fed75159bddb0e102fa05e4975`.
- Spawn: protótipo local marcado como histórico e estado atual alinhado ao backend/PostgreSQL — commit `efc95230c391c347718d93cbf7db3cd7a8a75f03`.
- Dungeons: pipeline de Access Points atribuído ao backend e comando de teste inexistente removido — commit `b1d50c3c36b0b5542e42e7ed0173a1bc0467dcbc`.
- Spawn funcional: erro de digitação corrigido — commit `17173ed734adbd3e4fe420ea2b3b114479372186`.
- Documentos de captura e progressão formatados segundo Prettier — commit `882f4eb7fa874632420bb2ab46a094053352c5cb`.

### Validação final do frontend

No HEAD `f724cce`, o GitHub Actions concluiu com sucesso:

- `Production build`: success.
- `Prettier check`: success.

Verificações adicionais:

- Os links relativos dos 17 arquivos Markdown rastreados foram verificados; nenhum destino quebrado foi encontrado.
- As 21 espécies e suas configurações de Fields/ataques foram comparadas com o catálogo de gameplay do backend; não foi identificada divergência nas definições revisadas.
- Os 98 componentes e as 105 folhas CSS permanecem abaixo de 100 linhas.
- Não foram encontrados `any` nem `export default` nos componentes; também não foram encontrados seletores BEM nas folhas CSS revisadas.
- Os contratos de captura, Access Point, decomposição, Power Up, nickname e PATCH de preferências foram conferidos entre frontend e backend; os payloads e a autoridade do servidor estão alinhados.

### Pendências que permanecem

1. **Validação em navegador/dispositivo:** GPS, MapLibre, gestos, interrupção de transições, feedback de captura e Access Point ainda precisam de validação funcional real. Build não comprova esses comportamentos.
2. **Testes automatizados:** o frontend não possui script de teste ou lint no `package.json`. O CI executa somente build de produção e Prettier; não há cobertura automatizada de comportamento runtime.
3. **Player cloud store:** continua sendo a fachada de sessão/cache/listeners/orquestração, com transporte HTTP e fila de persistência extraídos. Não foi encontrada outra fronteira independente que justifique uma divisão adicional.
4. **Backend #11:** os contratos foram revisados estaticamente, mas o PR backend continua aberto e deve ser integrado antes de tratar o PR frontend #48 como pronto para produção. Os checks do frontend não substituem validação transacional ou de banco no backend.

Nenhum merge, rebase, force-push ou deploy foi realizado.

## 12. Revalidação da reutilização e componentização

**HEAD revisado:** `6cbce536fde7007720661e1079fdd2f7e5e04425`  
**Data:** 2026-12-12  
**PR frontend:** #48, aberto e mergeável.  
**PR backend:** #11, aberto e mergeável; continua sendo dependência funcional do #48.

### Contratos transversais confirmados

- `GameViewport` é o único responsável pela escala 360×640 e envolve autenticação, pré-onboarding e jogo. O componente `Game` não recalcula nem duplica essa escala.
- Jogo e pré-autenticação usam o mesmo hook `useScreenTransition` e o mesmo componente `ScreenTransition`. Os estados de navegação continuam separados por domínio; não há motivo para um controlador global.
- Autenticação inicial oferece entrar ou criar conta. O modo escolhido atravessa o diálogo e é entregue à tela de autenticação; o fluxo de nome permanece pós-autenticação, condicionado à ausência de nome no perfil.
- `AsyncOperationFeedback` fornece o mesmo estado visual de salvamento, erro e retry para captura e coleta de Access Point.
- Perfil reutiliza `PlayerProfileLevelProgress` e `PlayerProfileFriends`; Research e Quests reutilizam `GameWorkInProgress` para a mensagem compartilhada.
- Authentication, MainMenu, Digital Encyclopedia e PlayerProfile usam a animação comum `game-screen-enter`. Keyframes equivalentes foram removidos das folhas específicas.

### Correções realizadas nesta rodada

- `WorldPointScreen.style.css`: variáveis de acento compartilhadas entre Access Point e Dungeon e redução da folha para menos de 100 linhas, preservando `pointer-events: auto`.
- `DigimonCollectionTabs`: regras de cabeçalho e heading movidas para a folha do próprio componente; removida a importação da folha da tela-pai.
- As folhas CSS ativas alteradas no PR foram verificadas quanto a `@import` entre componentes; nenhuma dependência cruzada permaneceu.
- Os componentes e folhas CSS ativos alterados no PR foram contados. Todos respeitam o limite de 100 linhas; maior componente: 90 linhas; maior folha CSS: 94 linhas. Caminhos removidos pelo PR foram excluídos dessa contagem.
- A verificação de ownership também confirmou que os estilos de entrada da Enciclopédia ficam nos componentes correspondentes, sem duplicação ativa do seletor de entrada.

### Commits desta rodada

- `5db5e7c`, `d3e0139`: consolidam os estilos compartilhados de Access Point/Dungeon e preservam a interação.
- `6b9f85e`, `626835f`, `c9985fa`: ajustes de formatação nos arquivos modificados.
- `788cbca`: move os estilos das tabs para o componente proprietário.
- `930be1c`: corrige a formatação final do import do MainMenu.
- `549c5ed`, `6cbce53`: correção de formatação após a extração de `GameWorkInProgress` e a reutilização da animação compartilhada.

### Validação

No HEAD `6cbce536fde7007720661e1079fdd2f7e5e04425`, o GitHub Actions concluiu com sucesso:

- `Production build`: success.
- `Prettier check`: success.

A validação continua sendo estática e de build. GPS, MapLibre, gestos, interrupção de animações e fluxos reais de captura/Access Point ainda precisam de teste em navegador/dispositivo. Não foram executados testes automatizados de comportamento; o projeto não possui script de testes configurado.

Nenhum merge, rebase, force-push ou deploy foi realizado.

## 13. Ações assíncronas de coleção — resolvido

**HEAD revisado:** `492dae7bcc7a37a767700be74e734a34bc6f83fc`  
**Data:** 2026-12-12  
**PR frontend:** #48, aberto e mergeável.  
**PR backend:** #11, aberto e mergeável; permanece dependência funcional do #48.

### Correções aplicadas

- Criado o hook reutilizável `useAsyncOperation`, responsável por estado de execução, prevenção de chamadas concorrentes, erro e repetição da mesma operação.
- Os contratos de nickname, Power Up e decomposição propagam `Promise<boolean>` de ponta a ponta, sem descartar o resultado assíncrono.
- O modal de nickname só fecha após confirmação do backend. Em falha, apresenta o componente comum `AsyncOperationFeedback` com mensagem localizada e retry.
- O modal de decomposição permanece aberto enquanto a ação está em andamento; em falha, apresenta erro e retry. A confirmação só fecha após sucesso.
- Power Up substitui temporariamente o botão por `AsyncOperationFeedback`; em falha, o jogador pode repetir a operação.
- O retry de Power Up/decomposição reutiliza a mesma closure. O hook `usePlayerCollection` mantém a mesma chave de idempotência após falha e só a descarta após sucesso.
- Ao editar o nickname depois de uma falha, a operação antiga é invalidada; uma nova submissão usa o valor atual e não repete um payload obsoleto.
- Nenhum recurso, level ou item é atualizado otimisticamente no frontend. A atualização visual continua derivada do estado autoritativo devolvido pelo backend.

### Commits

- `f615a86`: cria `useAsyncOperation`.
- `9e5373c`: propaga os contratos assíncronos booleanos.
- `c8785a8`: integra feedback e retry nos modais de nickname/decomposição.
- `e062fac`: integra feedback e retry ao Power Up.
- `492dae7`: invalida o retry antigo quando o nickname é editado após falha.
- `c80f41b`: aplica o formato Prettier produzido pelo runner e restaura o workflow de CI à configuração original.

### Validação

No HEAD `492dae7bcc7a37a767700be74e734a34bc6f83fc`, o GitHub Actions CI #983 concluiu com sucesso:

- `Production build`: success.
- `Prettier check`: success.

A validação de build/formatting não substitui teste real de fluxo. A interação com o backend em rede instável, os estados de loading/error/retry, o comportamento de swipe durante uma ação e a consistência visual dos modais ainda precisam de validação em navegador/dispositivo. O frontend segue sem script de testes automatizados.

Nenhum merge, rebase, force-push ou deploy foi realizado.

## 14. Revisão funcional complementar do backend PR #11

**Backend HEAD revisado:** `87c08271a7ab4475be243d614660f41d2df3b52f`  
**Data:** 2026-12-13  
**PR backend:** #11, aberto e mergeável.

### Problemas encontrados e corrigidos

- **Cooldown de Access Point:** uma tentativa nova durante o cooldown copiava o resultado da coleta anterior para uma nova chave de idempotência e devolvia as recompensas antigas com `replayed: true`. O frontend interpretava isso como sucesso. Agora a tentativa nova recebe conflito e não cria recibo; uma repetição da chave de uma coleta realmente concluída continua retornando o resultado original. Commit `340455f6`.
- **Preferências nulas:** `@IsOptional()` ignorava tanto `undefined` quanto `null`, permitindo gravar valores incompatíveis com o contrato, como `profile.name = null`. O DTO agora ignora somente propriedades ausentes e valida/rejeita valores nulos. Commit `e4c2468f`.
- **Geocodificação antes da elegibilidade:** a captura consultava Photon/Nominatim antes de verificar se o spawn havia sido apresentado à conta e se a posição recente estava dentro de 80 metros. A pré-validação agora evita chamadas externas para spawns não apresentados, sem posição recente ou fora de alcance. A transação ainda repete as validações definitivas. Commit `02d0fa91`.
- **Escrita desnecessária na linha do jogador:** `resolvePlayerId` fazia um UPSERT que atualizava a linha mesmo quando o jogador já existia. Como presença e consulta de spawns são recorrentes, isso criava escrita e lock desnecessários. Agora faz leitura primeiro e só cria o registro quando necessário. Commit `61a2833b`.
- **Descrição do PR:** removida a afirmação incorreta de que endpoints de remoção/incubação de Digitamas estavam incluídos. Essas ações não fazem parte do PR #11.

### Conferência de dados e contratos

- Os IDs, Fields e listas de ataques das 21 espécies In-Training do frontend foram comparados com `GAMEPLAY_SPECIES`; não foi encontrada divergência nos dados revisados.
- A geração de level de 1 a 30 em incrementos de 0,5 corresponde à especificação de progressão. Não foi alterada.
- Os payloads de captura, Access Point, presença, nickname, decomposição, Power Up e atualização de preferências foram conferidos entre os dois repositórios.
- A validação de proximidade usa a última posição registrada nos 45 segundos anteriores e o limite de 80 metros, conforme as especificações de captura e Access Points.

### Validação automatizada

No backend HEAD `87c08271a7ab4475be243d614660f41d2df3b52f`, GitHub Actions CI #185 concluiu com sucesso:

- `npm run format:check`.
- Verificações `node --check` dos seis scripts de importação/geração.
- `npm run build` (NestJS).

O CI anterior #174 também havia passado no código pré-refatoração. O pipeline não executa testes automatizados nem aplica migrations a um banco de validação. Não foi executada validação transacional contra banco real.

### Pendências não visuais

1. **Falha ao persistir fuga — resolvida:** `useSpawnTokens.removeEncounter` agora aguarda a confirmação de `POST /api/spawns/dismiss` antes de remover o encontro local. A ação retorna `Promise<boolean>` até `useCaptureFailureFlow`; em falha, `AsyncOperationFeedback` exibe erro e retry, reutilizando a mesma operação. Commit frontend `beab6297` a `b4ba73f6`. O retry pode ser repetido com segurança porque o descarte do spawn é idempotente.
2. **Testes de integração:** captura, cooldown, idempotência, Power Up, decomposição, nickname, proximidade e concorrência ainda precisam ser exercitados contra um banco de teste. As migrations 008–011 também não foram executadas nesta revisão.
3. **Concentração de responsabilidades — resolvida estruturalmente:** `GameplayActionsService` foi reduzido a uma fachada de delegação. As ações foram separadas em `PlayerCaptureActionsService`, `PlayerAccessPointActionsService` e `PlayerDigimonActionsService`. O acesso transacional comum (lock do jogador e recibos de idempotência) ficou em `PlayerGameplayRepository`; normalização do estado e validação da chave ficaram em `player-gameplay.helper.ts`. Os endpoints, os nomes dos métodos usados pelo controller, as transações e as regras de negócio foram preservados. Commits backend: `150d665`, `0552954`, `d36118a`, `1c2f631`, `c766c58`, `33f5550`, `35a9e8a`, `49a37a4`, `240e287` e `87c0827`.

PR #48 e PR #11 permanecem abertos. Nenhum merge, rebase, force-push ou deploy foi realizado.
