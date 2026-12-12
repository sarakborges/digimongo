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
