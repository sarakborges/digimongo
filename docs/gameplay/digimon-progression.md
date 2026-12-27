# Progressão do jogador e dos Digimons

**Status:** atualizado em 2026-12-23.  
**Escopo:** níveis, XP, atributos, CP, Digital Energy, Codes, Power Up,
Digivolução por Patterns e diretrizes para Hyper Training futuro.

Este documento registra as decisões atuais para a progressão do Digimongo. A pesquisa de referência do Pokémon GO está em [pokemon-go-levels-and-cp.md](../research/pokemon-go-levels-and-cp.md).

## 1. Princípios definidos

- Manter separados o nível do jogador e o nível individual de cada Digimon.
- Usar o modelo de progressão por XP do Pokémon GO como referência próxima, sem reinventar a estrutura sem necessidade.
- O nível máximo individual de um Digimon será **50**.
- Manter os atributos, IVs e a fórmula de CP do Pokémon GO.
- Não implementar o bônus de Best Buddy.
- Usar **Codes** no lugar dos doces do Pokémon GO para fortalecer Digimons.
- A captura concede a instância do Digimon à coleção e também recompensa o jogador com Codes de espécie, atributo e campo/família.
- Level, IVs e ataques do encontro são gerados e persistidos no servidor quando o spawn é criado. A captura transfere exatamente esses dados para a coleção, sem novo sorteio.
- Uma mecânica futura de Hyper Training poderá aprimorar os IVs.

## 2. Progressão do jogador

O jogador progride acumulando XP em atividades do jogo, seguindo de perto a estrutura do Pokémon GO.

A intenção é preservar o modelo conhecido de XP e níveis, adaptando apenas o que for necessário às atividades próprias do Digimongo. Não há motivo definido para criar uma curva completamente diferente.

Implementação inicial:

- O limite do jogador acompanha o limite atual do Pokémon GO: nível 80.
- Os requisitos cumulativos de XP por nível seguem a curva reequilibrada em outubro de 2025.
- Cada captura bem-sucedida concede 100 XP, além das recompensas de recursos.
- O XP excedente é mantido ao subir de nível; o nível e a barra são derivados do XP total.
- As tarefas especiais de progressão dos níveis 71–80 do Pokémon GO não são reproduzidas nesta primeira versão.

O nível do jogador e o nível de um Digimon são progressões distintas. O XP da conta não deve ser confundido com a experiência ou o fortalecimento de uma instância individual.

O perfil do jogador, persistido no backend, armazena o saldo global de **Digital Energy** e o inventário de **Species Codes**, separado por espécie. Perfis antigos são migrados na leitura com saldo zero e inventário vazio, preservando o nome e as preferências já salvas.

## 3. Nível individual do Digimon

Cada Digimon capturado possui seu próprio nível.

- O nível máximo individual será **50**.
- O fortalecimento deve avançar em incrementos de **0,5 nível**, como no Pokémon GO.
- O nível individual participa diretamente do cálculo de CP e HP por meio do CPM correspondente.
- Não existe bônus equivalente a Best Buddy: o nível efetivo nunca recebe +1 por companheirismo.
- O nível do jogador pode limitar o nível até o qual os Digimons podem ser fortalecidos; os limites exatos por nível de jogador ainda precisam ser definidos.

### 3.1 Power Up

O Power Up aumenta o nível individual de um Digimon em 0,5.

O Power Up consome dois recursos em conjunto:

- **Digital Energy:** recurso global compartilhado pelo jogador, equivalente funcional ao Stardust do Pokémon GO.
- **Species Code:** Code específico da espécie do Digimon treinado, equivalente funcional aos doces.

Cada captura bem-sucedida concede **100 Digital Energy** e **1 Species Code** da espécie capturada. Os custos iniciais aumentam por faixas de nível:

| Level atual | Digital Energy | Species Codes |
| ----------- | -------------: | ------------: |
| 1–10,5      |            100 |             1 |
| 11–20,5     |            200 |             2 |
| 21–30,5     |            300 |             3 |
| 31–40,5     |            400 |             4 |
| 41–49,5     |            500 |             5 |

Esses valores são o balanceamento inicial do protótipo e podem ser ajustados após testes. O custo é calculado com base no level atual antes de cada aumento de 0,5. O treinamento não pode ultrapassar o level 50.

Codes de atributo e de campo/família continuam definidos como categorias de recompensa possíveis, mas não fazem parte do custo inicial do Power Up.

## 4. Atributos, IVs, CP e HP

O Digimongo adotará os mesmos três atributos e a mesma estrutura matemática do Pokémon GO:

| Atributo | Função                                                      |
| -------- | ----------------------------------------------------------- |
| Attack   | Ataque; entra diretamente no cálculo de CP.                 |
| Defense  | Defesa; entra no cálculo por raiz quadrada.                 |
| Stamina  | Vigor; entra no cálculo por raiz quadrada e determina o HP. |

Cada espécie/forma terá seus próprios atributos-base. Cada instância capturada terá três IVs individuais:

- Attack IV: de 0 a 15.
- Defense IV: de 0 a 15.
- Stamina IV: de 0 a 15.

Os três IVs são sorteados individualmente no intervalo inteiro inclusivo de 0 a 15, com distribuição uniforme. O sorteio é realizado quando o token do Digimon é criado no mapa, não ao abrir a captura. O level inicial também é sorteado nesse momento, entre 1 e 30 em incrementos de 0,5. O token mantém os mesmos valores enquanto existir no mapa; uma captura bem-sucedida persiste level e IVs junto da instância.

### 4.1 Fórmula de CP

Será usada a fórmula do Pokémon GO, com os atributos-base somados aos IVs individuais e o CPM do nível individual:

```text
A = AttackBase + AttackIV
D = DefenseBase + DefenseIV
S = StaminaBase + StaminaIV

CP = max(10, floor(A * sqrt(D) * sqrt(S) * CPM(level)^2 / 10))
```

### 4.2 Fórmula de HP

```text
HP = max(10, floor(S * CPM(level)))
```

O resultado de CP e HP é calculado, não aumentado por um valor fixo por Power Up. O CPM deve corresponder ao nível individual, incluindo os meios-níveis, e o cálculo deve usar dados de CPM consistentes com a referência técnica do Pokémon GO.

A fórmula matemática permanece inalterada; os atributos-base são próprios de cada espécie e forma. O catálogo multiplica os atributos originais de In-Training por 2,4 e os de Rookie por 2,8, arredondando cada resultado para o inteiro mais próximo. Dorimon agora usa Attack 96, Defense 91 e Stamina 134. A simulação de todas as combinações de IVs (0–15), níveis de 1 a 50 em passos de 0,5 e espécies confirmou aumento de CP em cada Power Up: mínimo de +1 CP por treino para In-Training e +8 CP para Rookies. Com nível e IVs iguais, o CP de cada Rookie fica pelo menos 1,8 vez acima de sua forma prévia.

O CP é exclusivamente derivado: não é armazenado em `DigimonEncounter` nem em `CapturedDigimon`. Cada apresentação calcula o valor usando os atributos-base da espécie, o level e os IVs da instância. Assim, alterar os atributos-base atualiza automaticamente o CP exibido de todas as instâncias daquela espécie. Apenas level e IVs individuais são persistidos.

### 4.3 Recalcular CP e HP

CP e HP precisam ser recalculados sempre que uma entrada do cálculo mudar, incluindo:

- Power Up / mudança de nível.
- Hyper Training futuro / mudança de IV efetivo.
- Mudança de espécie ou forma, caso a digivolução altere os atributos-base.

Na Digivolução, a instância preserva ID, level, IVs, nickname e data de captura.
O CP é recalculado com os atributos-base da nova forma; os ataques passam a ser
selecionados a partir do catálogo da forma de destino.

### 4.4 Avaliação dos IVs por estrelas

A classificação visual usa a soma simples dos três IVs individuais, com máximo de 45 pontos, seguindo as faixas do appraisal do Pokémon GO:

| Soma dos IVs | Estrelas |
| -----------: | -------: |
|         0–22 |        0 |
|        23–29 |        1 |
|        30–36 |        2 |
|        37–45 |        3 |

A distribuição entre Attack, Defense e Stamina não altera a classificação quando a soma é a mesma. O Digimongo exibe sempre três posições de estrela: a quantidade correspondente à faixa fica amarela e as restantes ficam navy. Um total perfeito de 45/45 também usa três estrelas amarelas; o selo especial de Pokémon perfeito do Pokémon GO não é reproduzido nesta representação.

## 5. Captura e recompensa de Codes

Uma captura bem-sucedida adiciona uma instância à coleção e concede recursos ao perfil do jogador. O backend calcula e persiste todas as recompensas na mesma transação.

### 5.1 Recompensas implementadas

| Recompensa     | Quantidade e regra                                                                                        |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| Species Code   | Exatamente 1 Code da espécie capturada por captura bem-sucedida.                                          |
| Code Fragments | Quantidade inteira inclusiva entre 1 e 2 para cada espécie In-Training atual.                             |
| Digital Energy | 100 unidades por captura, adicionadas ao saldo global do perfil.                                          |
| XP base        | 100 XP por captura bem-sucedida.                                                                          |
| Bônus de XP    | Bônus por primeira captura da espécie, streak diário e captura sem erros; regras detalhadas na seção 8.2. |
| Pattern        | Chance configurada na espécie, verificada somente se o Pattern ainda não tiver sido descoberto.           |

A resposta da ação contém os valores efetivamente concedidos. A interface apresenta esses valores sem calcular recompensas nem alterar saldos por conta própria.

### 5.2 Code Fragments por espécie

Cada definição de espécie contém `codeFragmentDrop: { min, max }`. Os limites são inteiros inclusivos e pertencem à configuração de cada espécie. Para as 21 espécies In-Training atuais, ambos os valores são `1` e `2`. O backend sorteia a quantidade apenas durante uma captura bem-sucedida e soma o resultado ao saldo global `codeFragments` do perfil.

### 5.3 Regras de concessão

- O Species Code da espécie capturada é sempre concedido exatamente uma vez por captura bem-sucedida.
- Cada captura bem-sucedida também concede 100 Digital Energy e 100 XP base.
- Code Fragments são sorteados no intervalo inclusivo definido pela espécie; no catálogo atual, o intervalo é de 1 a 2.
- O bônus de primeira captura, o streak diário, o bônus por captura sem erros e a descoberta de Pattern são calculados pelo backend.
- A tela de recompensa apresenta o resultado confirmado pelo servidor. Reabrir a tela ou repetir uma requisição não pode duplicar recompensas.
- Uma captura fracassada ou cancelada não concede instância, Codes, Digital Energy ou XP.
- Power Up consome somente Digital Energy e Species Code da espécie. Code Fragments não são custos de treinamento.

### 5.4 Categorias futuras

Codes de atributo e de Field/família são possibilidades de design, mas não são recompensas implementadas no contrato atual de captura. Não presumir que uma espécie conceda esses materiais nem apresentá-los no inventário até que as regras, os dados e os endpoints sejam definidos.

A terminologia geral de recursos continua sendo **Codes**. Não usar o prefixo “Digi” nem o termo “Chips”. “Code Fragments” é um recurso separado de Species Codes e de Digital Energy.

## 6. Hyper Training — funcionalidade futura

Os IVs são gerados na captura, mas não serão necessariamente imutáveis para sempre. Está prevista uma mecânica futura de **Hyper Training**, baseada no Pokémon GO.

A intenção é reproduzir o funcionamento do Hyper Training do Pokémon GO, sem reaproveitar necessariamente seu item ou sua forma de obtenção:

- Selecionar uma instância específica da coleção.
- Exigir um nível mínimo de vínculo equivalente a Good Buddy. O Digimon também precisa estar associado ao jogador durante o progresso das tarefas; como o Digimongo ainda não definiu um sistema de companheirismo, essa representação fica para o design futuro.
- Escolher Attack, Defense e/ou Stamina para treinar e definir o valor-alvo de cada atributo, respeitando o limite 15.
- A quantidade de tarefas de cada atributo corresponde à quantidade de pontos que se deseja adicionar.
- Cada tarefa concluída concede +1 ponto ao IV correspondente. Só pode haver uma tarefa ativa por atributo de cada vez.
- As tarefas devem refletir o atributo treinado: batalhas para Attack; interação, exploração e captura para Defense; exploração junto do Digimon para Stamina.
- Os valores-alvo podem ser ajustados durante o treinamento, mas nunca abaixo do IV atual. Pontos já concedidos por tarefas concluídas não podem ser desfeitos.
- O treinamento deve ter um prazo máximo de 365 dias após ser iniciado.
- Digimons com todos os IVs no máximo não precisam ser elegíveis. As restrições específicas de elegibilidade devem acompanhar as regras equivalentes do Pokémon GO, adaptadas às condições que existirem no Digimongo.
- O aumento dos IVs efetivos exige recalcular CP e HP.

No Pokémon GO atual, Silver Bottle Caps iniciam treinamento de um atributo, enquanto Gold Bottle Caps permitem selecionar múltiplos atributos. O Digimongo deverá preservar a diferença funcional entre treinamento de um ou vários atributos caso a mecânica use um item ou serviço equivalente, mas não usará Bottle Caps nem copiará a forma de obtenção desses itens.

### 6.1 Início do treinamento no Digimongo

O Digimongo **não usará necessariamente Bottle Caps**. A forma de iniciar o Hyper Training ainda está em aberto:

- Um item próprio, com identidade e obtenção definidas pelo Digimongo; ou
- Uma interação/serviço oferecido por um NPC.

Essa decisão fica para o planejamento da funcionalidade. Não implementar Bottle Caps do Pokémon GO nem assumir que o item será a solução definitiva.

A adaptação também deverá decidir como representar o requisito de vínculo mínimo do Pokémon GO, as restrições de elegibilidade e o prazo de conclusão, caso sejam mantidos literalmente. O Digimongo não possui ainda um sistema equivalente de Buddy definido.

**Fora do escopo atual:** Hyper Training não será implementado junto com os níveis, CP ou Data iniciais. Os IVs começam definidos na captura; a capacidade de treiná-los será uma etapa futura.

Referências oficiais do comportamento atual:

- [Pokémon GO Help Center — What is Hyper Training?](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/5103-what-is-hyper-training/?hl=en)
- [Pokémon GO — Into the Wild 2026: Silver Bottle Cap e tarefas de treinamento](https://pokemongo.com/en/news/into-the-wild-2026)

## 7. Decisões pendentes

| Tema                         | Definido                                                                         | Pendente                                                           |
| ---------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Nível máximo do Digimon      | 50                                                                               | —                                                                  |
| Incremento de nível          | 0,5 por Power Up                                                                 | —                                                                  |
| Atributos e fórmula de CP/HP | Mesmo modelo do Pokémon GO                                                       | Atributos-base por espécie/forma                                   |
| Best Buddy                   | Não haverá bônus equivalente                                                     | —                                                                  |
| IVs                          | Gerados quando o token é criado, três valores uniformes de 0 a 15                | —                                                                  |
| Level inicial                | Sorteado quando o token é criado, de 1 a 30 em passos de 0,5                     | —                                                                  |
| XP do jogador                | Modelo próximo ao Pokémon GO                                                     | Ações, valores, curva exata e limite                               |
| Power Up                     | 0,5 nível por ação; consome Digital Energy global + Species Codes                | Balanceamento inicial de custo registrado na seção 3.1             |
| Recompensa da captura        | Digimon + Codes de espécie, atributo e campo/família                             | Configuração de recompensas para cada espécie/forma                |
| Hyper Training               | Previsto, baseado no Pokémon GO                                                  | Item próprio ou NPC; requisitos e adaptação de elegibilidade/prazo |
| Digivolução                  | Pattern e composição flexível; consumo transacional; ID, level e IVs preservados | Novos Patterns e rotas                                             |

## 8. Separação de responsabilidades

A futura implementação deverá preservar os limites de domínio:

- **Dados da espécie/forma:** atributos-base de Attack, Defense e Stamina.
- **Instância capturada:** nível individual e IVs daquela instância.
- **Progressão do jogador:** XP, nível da conta e limites/desbloqueios.
- **Perfil do jogador:** saldo global de Digital Energy e inventário de Species Codes por espécie.
- **Inventário de Codes:** quantidades por espécie, atributo e campo/família; no treinamento inicial, só o Code da espécie é consumido.
- **Power Up:** validação de custo, consumo de Digital Energy e Species Code e aumento de 0,5 nível.\n- **Digivolução:** resolução do Pattern, composição de recursos, consumo transacional e troca da forma da instância.
- **CP/HP:** helpers puros que calculam valores a partir dos atributos e CPM.
- **Recompensas de captura:** regra de domínio separada da interface.
- **Hyper Training:** sistema futuro separado do Power Up.

Componentes de interface não devem conter fórmulas, tabelas de CPM, tabelas de custo ou regras de recompensa.

**Estado atual:** level inicial e IVs aleatórios são gerados uma vez ao criar cada spawn no backend; o CP é calculado a partir dos atributos-base, IVs e CPM do level sempre que é exibido. A captura persiste level e IVs na coleção e concede 100 Digital Energy, 1 Species Code, 1–2 Code Fragments e 100 XP base. A primeira captura de cada espécie concede mais 500 XP uma única vez. O primeiro evento de captura do dia concede um bônus de streak de 500 XP; no sétimo dia consecutivo, o bônus é 2500 XP. O minigame sem erros concede mais 50 XP, calculados pelo servidor a partir do booleano enviado pelo cliente. O perfil exibe nível, progresso de XP e streaks. Power Up consome Digital Energy e Species Codes e aumenta 0,5 nível até o máximo 50. HP exibido e Hyper Training continuam fora desta implementação.

## 8.1 Code Fragments por espécie

Cada definição de espécie contém `codeFragmentDrop: { min, max }`. Os limites são inteiros inclusivos, configurados por espécie. Para o catálogo atual de 21 Digimons In-Training, todas as espécies usam `min: 1` e `max: 2`. O resultado é sorteado no backend apenas no momento da captura bem-sucedida e somado ao saldo global `codeFragments` no perfil persistido.

Perfis antigos são migrados durante a leitura, usando saldo inicial zero quando `codeFragments` ainda não existe. A tela de recompensa exibe o valor sorteado na categoria CODE.

## 8.2 Bônus de primeira captura e streaks diários

As recompensas de XP possuem bônus adicionais calculados no backend:

- Cada captura bem-sucedida concede 100 XP base.
- A primeira captura de cada espécie pelo jogador concede um bônus único de 500 XP.
- A captura sem erros concede 50 XP adicionais. O frontend envia somente o booleano `noErrors`; o backend calcula o valor.
- O primeiro evento de captura de cada dia concede 500 XP de streak.
- No sétimo dia consecutivo de atividade de captura, o bônus diário é de 2500 XP. O ciclo se repete a cada sete dias consecutivos.
- Capturas adicionais no mesmo dia não concedem outro bônus diário.

Os streaks de captura e de Access Points são independentes. A data é calculada no fuso `America/Sao_Paulo`. Um dia sem atividade reinicia o streak no próximo evento.

O streak de captura concede bônus de XP, mas não adiciona Digital Energy além das 100 unidades base de cada captura. O streak de Access Points também concede Digital Energy; sua regra está descrita em `access-points.md`.

## Identidade do perfil

O nome do jogador é exibido preservando maiúsculas e minúsculas. O ícone de lápis ao lado do nome abre o mesmo modal de edição compartilhado com os apelidos dos Digimons. Ao salvar, o valor é normalizado com remoção de espaços externos e persistido em `profile.name`, sem substituir os demais dados do perfil. O padding superior da tela de Profile acompanha os 20 px da tela da coleção de Digimons.

## Estatísticas de coleção no perfil

As estatísticas acumuladas são persistidas em `profile.statistics`. Elas não são derivadas da quantidade atual de itens na coleção, pois a decomposição de um Digimon não apaga o histórico de captura. O perfil apresenta todos os 9 Fields do catálogo (`Dark Area`, `Dragon's Roar`, `Deep Savers`, `Jungle Troopers`, `Metal Empire`, `Nightmare Soldiers`, `Nature Spirits`, `Virus Busters` e `Wind Guardians`) e os quatro valores de Attribute usados nas métricas (`Data`, `Vaccine`, `Virus` e `None`) em listas separadas, mesmo quando a contagem é zero. Cada categoria exibe seu ícone e contador; categorias sem arte de atributo usam o ícone de fallback. Os títulos seguem os formatos `TOTAL DIGIMONS COLLECTED BY FIELDS` e `TOTAL DIGIMONS COLLECTED BY ATTRIBUTES`. Não há um cabeçalho genérico `TOTAL ACTIVITIES`; os grupos de métricas são exibidos diretamente.

- `totalDigimonsCaught`: total de capturas bem-sucedidas.
- `speciesCaught`, `fieldsCaught` e `attributesCaught`: conjuntos sem duplicatas usados para contar espécies, Fields e Attributes distintos.
- `fieldCaptureCounts`: total histórico de capturas para cada Field associado à espécie capturada.
- `attributeCaptureCounts`: total histórico de capturas para cada Attribute, incluindo `None`, apresentado como `NO ATTRIBUTE`.
- `digitamasFound` e `digitamasHatched`: totais atualizados nos eventos de descoberta e incubação.

Cada captura incrementa o total e os contadores de cada Field e Attribute da espécie. `None` também é um Attribute: capturas sem atributo incrementam o contador `NO ATTRIBUTE` e esse valor aparece na grade de Attributes. Decompor um Digimon não reduz essas estatísticas. Perfis antigos são migrados com uma ocorrência mínima para cada categoria descoberta; quando a lista de espécies capturadas identifica uma espécie com `attribute: None`, a migração também cria uma ocorrência mínima de `None`. Frequências históricas exatas não podem ser reconstruídas porque a estrutura anterior armazenava somente presença, não contagem.

O saldo atual de Code Fragments também fica visível no perfil do jogador, separado das estatísticas acumuladas de captura, e é persistido no backend.

## 8. Patterns descobertos

O perfil armazena `discoveredPatterns`, uma lista sem duplicatas dos IDs das espécies cujos Patterns o jogador desbloqueou. Perfis anteriores à implementação recebem uma lista vazia na leitura.

Cada espécie define `patternDropChance` (0–1). A chance é verificada somente durante uma captura bem-sucedida quando o Pattern daquela espécie ainda não está no perfil. O perfil exibe a quantidade total de Patterns descobertos.

## 9. Digivolução por Patterns

A Digivolução usa Patterns estáticos do catálogo de jogo. Cada espécie declara
`patternIds` com os IDs dos Patterns que podem partir daquela forma; cada
Pattern referencia uma espécie de destino e uma lista de requisitos. A relação
não depende de coletar o próprio Pattern.

Os Patterns de evolução são dados de catálogo e não são itens. Eles não entram
em `discoveredPatterns` nem no inventário de composing patterns, que permanece
uma mecânica separada.

### 9.1 Requisitos e composição

Cada requisito declara:

- `type`: `digitalEnergy`, `fieldCode`, `attributeCode` ou `speciesCode`.
- `resourceId`: identificador do recurso. Para Field Codes usa o nome oficial do
  Field; para Attribute Codes usa o nome do atributo; para Species Codes usa o
  ID da espécie. Digital Energy usa `digitalEnergy`.
- `percentage`: contribuição percentual por unidade selecionada. O requisito obrigatório de Digital Energy contribui com 0%.
- `amountPerUnit`: quantidade do recurso consumida por unidade selecionada.
- `mandatory`: quando `true`, o requisito é selecionado automaticamente, não pode ser removido e precisa ser consumido na evolução.

O jogador pode combinar os requisitos opcionais do Pattern, limitado ao saldo disponível de cada recurso. Field Code contribui 15% por unidade quando a forma prévia possui oficialmente aquele Field e 5% quando não possui. Attribute Code contribui 10% quando a forma prévia e o destino compartilham o mesmo Attribute e 5% quando são diferentes. Species Code mantém a contribuição definida no Pattern (20% no catálogo atual). Como os In-Training usam `No Attribute`, seus Codes de Attribute contribuem atualmente com 5%. Cada Pattern In-Training → Rookie também exige **5.000 Digital Energy obrigatórios**, com 0% de contribuição para a barra. Esse requisito é selecionado automaticamente, não pode ser removido e precisa estar disponível para habilitar a confirmação. A contribuição dos recursos opcionais deve alcançar **100% ou mais**.

Ao confirmar, todos os recursos opcionais selecionados são consumidos, inclusive
o excedente acima de 100%, além dos 5.000 Digital Energy obrigatórios. O backend
valida o Pattern da forma atual, o requisito obrigatório, a existência de cada
requisito, os saldos e o progresso dentro de uma única transação idempotente. A interface não altera recursos localmente; ela apresenta o estado
retornado pelo servidor.

### 9.2 Pattern inicial: Koromon → Agumon

O catálogo inicial contém `koromon-to-agumon`, referenciado em `patternIds` de
Koromon:

| Requisito                 | Contribuição por unidade |
| ------------------------- | -----------------------: |
| Agumon Code               |                      20% |
| Nature Spirits (NSP) Code |                       5% |
| Dragon's Roar (DR) Code   |                       5% |
| Virus Busters (VB) Code   |                      15% |
| Metal Empire (ME) Code    |                       5% |
| Vaccine Code              |                       5% |
| 5.000 Digital Energy      |          Obrigatório; 0% |

A quantidade selecionada de cada requisito multiplica sua contribuição. Assim,
qualquer composição disponível que alcance 100% libera a evolução; os recursos
escolhidos são todos consumidos.

### 9.3 Persistência da evolução

A evolução altera a forma de uma instância já capturada, sem criar outra entrada
na coleção. O backend preserva `id`, `capturedAt`, `level`, `ivs`, `nickname` e
os demais dados individuais. Atualiza `speciesId`, nome e ataques conforme a
forma de destino. CP e outros atributos derivados passam a usar os
atributos-base da nova espécie.

### 9.4 Apresentação

- Os detalhes da Encyclopedia e de Collection exibem o card de evolução
  com o título localizado **EVOLUTIONS** acima da lista de formas de destino.
- Nos detalhes de Collection, cada forma possível inclui um botão EVOLVE
  alinhado à direita.
- EVOLVE abre um modal com todos os requisitos do Pattern, disponibilidade,
  contribuição por unidade, controles `+` / `-` e barra de progresso.
- CONFIRM permanece indisponível abaixo de 100%; CANCEL fecha o modal sem
  consumir recursos.
