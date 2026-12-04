# Pesquisa: níveis dos Pokémon e CP no Pokémon GO

**Data da pesquisa:** 2026-12-04  
**Objetivo:** documentar como a progressão do Treinador, o nível individual dos Pokémon e o cálculo de Combat Power (CP) funcionam no Pokémon GO, como referência para o sistema futuro do Digimongo.

## 1. Resumo executivo

O Pokémon GO tem duas progressões diferentes:

1. **Nível do Treinador:** representa a progressão da conta, baseada em Pontos de Experiência (PE/XP). Desbloqueia recompensas e define até que nível é possível fortalecer os Pokémon.
2. **Nível do Pokémon:** representa o fortalecimento de cada criatura individual. Aumenta por meio de Power Up e afeta seus atributos efetivos, CP e HP.

O **CP não é o nível**. Ele é um valor calculado a partir dos atributos-base da espécie, dos atributos individuais (IVs) e do multiplicador correspondente ao nível individual daquele Pokémon.

Estado atual confirmado para esta pesquisa:

- O limite do Treinador é **80**, desde 15 de outubro de 2025.
- O limite normal do nível de um Pokémon continua sendo **50**. O aumento do limite do Treinador não aumentou o limite dos Pokémon.
- Cada Power Up aumenta o nível do Pokémon em **0,5**.
- Um Pokémon Best Buddy ativo recebe um bônus temporário equivalente a **+1 nível**, podendo chegar efetivamente ao nível 51.
- O CP é recalculado quando o nível ou os atributos individuais mudam. Ele não recebe um incremento fixo e universal por Power Up.

## 2. Nível do Treinador

O Treinador ganha PE ao realizar atividades do jogo, como capturar Pokémon, visitar PokéStops e participar de batalhas. A soma de PE determina o nível da conta.

A progressão foi reequilibrada em 15 de outubro de 2025. O limite passou de 50 para 80 e os requisitos de PE foram alterados. Os valores abaixo são **totais acumulados**, não o PE necessário apenas para sair do nível anterior.

| Nível | PE total acumulado |
| ---: | ---: |
| 10 | 48.000 |
| 20 | 258.000 |
| 30 | 1.083.000 |
| 40 | 3.953.000 |
| 50 | 12.753.000 |
| 60 | 34.353.000 |
| 70 | 85.853.000 |
| 80 | 203.353.000 |

Do nível 71 ao 80, acumular o PE exigido não é suficiente: também é necessário concluir tarefas específicas de Level-Up Research. O PE excedente continua sendo acumulado enquanto essas tarefas não são concluídas.

**O nível do Treinador não entra diretamente na fórmula do CP.** Ele influencia a progressão da conta e limita o nível máximo até o qual os Pokémon podem ser fortalecidos.

Fonte oficial: [detalhes da atualização de progressão de níveis de 2025](https://pokemongo.com/pt-BR/news/pgo-leveling-update-details-2025) e [ajuda sobre níveis e medalhas](https://scopelyexplore.helpshift.com/hc/en/5-pokemon-go/faq/1088-how-do-i-level-up-and-earn-medals/).

## 3. Nível individual do Pokémon

Cada Pokémon possui seu próprio nível, independente do nível atual do Treinador.

### 3.1 Como o nível aumenta

- Um Power Up aumenta o nível individual em **0,5**.
- O nível pode assumir valores inteiros ou intermediários: por exemplo, 20, 20,5, 21 e 21,5.
- Cada Power Up aumenta CP e HP.
- O custo é pago em Poeira Estelar e doce específico da família evolutiva do Pokémon.
- Os custos podem aumentar conforme o Pokémon fica mais forte.
- Para os níveis acima de 40, é necessário Doce GG (Candy XL), além de Poeira Estelar.
- Como referência de custo, um Pokémon normal do nível 40 ao 50 exige 20 Power Ups, 250.000 de Poeira Estelar e 296 Doces GG. Os custos podem variar para Pokémon com condições especiais, como Lucky, Shadow ou Purified.

O nível individual não é o CP: dois Pokémon da mesma espécie e com CP semelhante podem ter níveis e IVs diferentes.

### 3.2 Limites e relação com o nível do Treinador

O nível do Treinador limita o nível máximo dos Pokémon que ele pode fortalecer:

- Antes do nível 40, o limite de fortalecimento é até **10 níveis acima do Treinador**.
- A partir do nível 40, o limite normal de Pokémon é alcançado: **nível 50**.
- O Doce GG pode começar a ser obtido a partir do nível 31 do Treinador e é utilizado para fortalecer Pokémon acima do nível 40.
- O aumento do limite do Treinador para 80 não alterou o limite normal dos Pokémon.

Exemplos:

| Nível do Treinador | Nível máximo de Pokémon |
| ---: | ---: |
| 20 | 30 |
| 31 | 41 |
| 35 | 45 |
| 39 | 49 |
| 40 ou superior | 50 |

A tabela considera o limite de fortalecimento normal, sem o bônus temporário de Melhor Companheiro.

### 3.3 Bônus de Melhor Companheiro

Um Pokémon com status de Best Buddy, enquanto estiver definido como companheiro ativo, recebe um bônus temporário de nível equivalente a +1. Portanto, um Pokémon fortalecido até o nível 50 pode alcançar nível efetivo 51 enquanto o bônus estiver ativo.

Esse bônus não aumenta o limite permanente de fortalecimento e não é um Power Up adicional.

Fontes: [Central de Ajuda — Powering Up Pokémon](https://scopelyexplore.helpshift.com/hc/en/5-pokemon-go/faq/1121-powering-up-pokemon/) e [Go Silph — Level 40 to 50](https://gosilph.com/guides/level-40-to-50-xl-candy).

## 4. Como o CP é calculado

O CP é calculado usando três atributos-base da espécie:

- **Attack:** Ataque-base.
- **Defense:** Defesa-base.
- **Stamina:** Vigor-base, utilizado no cálculo de HP.

Cada Pokémon também possui bônus individuais chamados **IVs** (*Individual Values*). Os IVs de Ataque, Defesa e Vigor são adicionados aos atributos-base correspondentes.

A fórmula padrão é:

```text
CP = max(
  10,
  floor(
    (
      (AttackBase + AttackIV)
      * sqrt(DefenseBase + DefenseIV)
      * sqrt(StaminaBase + StaminaIV)
      * CPM(level)^2
    ) / 10
  )
)
```

O resultado é arredondado para baixo e possui mínimo de 10.

O HP é calculado separadamente:

```text
HP = max(
  10,
  floor((StaminaBase + StaminaIV) * CPM(level))
)
```

### 4.1 O que cada parte representa

| Entrada | Significado |
| --- | --- |
| Atributos-base | Valores definidos pela espécie/forma do Pokémon. |
| IVs | Bônus individuais de Ataque, Defesa e Vigor daquele exemplar. |
| Nível | Nível individual atual do Pokémon, incluindo meio-níveis. |
| CPM | *Combat Power Multiplier*, multiplicador associado ao nível individual. |
| floor | Arredondamento para baixo. |
| max(10, ...) | Garante o CP e HP mínimos de 10. |

Os valores de CPM são dados internos do jogo, extraídos do Game Master e publicados por ferramentas comunitárias. Eles não são uma constante única: cada nível tem seu próprio multiplicador. Para um meio-nível, a ferramenta de referência calcula o CPM pela raiz quadrada da média dos quadrados dos CPMs dos dois níveis inteiros adjacentes: `sqrt((CPM(n)^2 + CPM(n+1)^2) / 2)`. Uma implementação deve usar uma tabela de CPM versionada ou essa regra aplicada aos valores corretos do Game Master, não uma progressão linear inventada.

Como o CPM aparece elevado ao quadrado na fórmula do CP, o crescimento do CP não é linear em relação ao nível. O incremento de CP também não é igual para todas as espécies ou indivíduos.

### 4.2 Por que Ataque tem maior influência no CP

O Ataque entra diretamente na multiplicação, enquanto Defesa e Vigor entram por suas raízes quadradas. Por isso, uma diferença de IV em Ataque costuma ter impacto maior no CP exibido do que a mesma diferença em Defesa ou Vigor.

Isso não significa que Defesa e Vigor sejam pouco importantes em combate. O CP é um índice calculado, não uma medida completa de desempenho: dano, sobrevivência, HP, movimentos, tipos e regras do modo de batalha também importam.

### 4.3 Exemplo real de crescimento

Para o mesmo Pokémon, mantendo espécie e IVs:

- CPM no nível 40: aproximadamente **0,7903**.
- CPM no nível 50: aproximadamente **0,8403**.
- Os atributos efetivos crescem aproximadamente **6,3%**.
- Como o CPM aparece ao quadrado na fórmula, o CP cresce aproximadamente **13%**.

Um Mewtwo com IVs 15/15/15, por exemplo, passa de aproximadamente **4.178 CP no nível 40** para **4.724 CP no nível 50**.

O resultado demonstra por que não devemos implementar CP como "CP atual + valor fixo por nível". O ganho depende dos atributos do indivíduo e do CPM dos níveis envolvidos.

Fonte de cálculo e dados: [Pokémon GO Hub — CP Calculator](https://db.pokemongohub.net/tools/cp-calculator) e [Go Silph — Level 40 to 50](https://gosilph.com/guides/level-40-to-50-xl-candy).

## 5. IVs e Hyper Training

Os IVs representam os atributos individuais de cada exemplar, separados dos atributos-base da espécie. Na escala tradicional do Pokémon GO, cada um dos três IVs varia de 0 a 15.

Além do valor inicial de IV, o sistema atual possui **Hyper Training**:

- Usa Bottle Caps para iniciar o treinamento de um Pokémon elegível.
- Permite aumentar Ataque, Defesa e/ou HP por meio de tarefas específicas.
- Cada tarefa concluída adiciona um ponto ao atributo escolhido.
- O aumento dos atributos pode aumentar o CP.
- Pokémon Shadow e Pokémon com avaliação de quatro estrelas não são elegíveis.
- O Pokémon precisa ter alcançado ao menos Good Buddy para iniciar o processo.
- O treinamento precisa ser concluído dentro do prazo de até um ano após o uso da Bottle Cap.

Portanto, a afirmação de que os IVs nunca mudam não descreve mais integralmente o jogo atual. Para fins de cálculo, devem ser considerados os valores efetivos dos atributos individuais após eventuais treinamentos.

Fontes oficiais: [Central de Ajuda — Hyper Training](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/5103-what-is-hyper-training/?hl=eng) e [anúncio oficial do Hyper Training](https://pokemongo.com/en/news/into-the-wild-2026).

## 6. Evolução e mudança de CP

Evoluir um Pokémon também pode aumentar CP e HP. Isso é diferente de usar Power Up:

- **Power Up:** aumenta o nível individual e altera o CPM aplicado aos atributos.
- **Evolução:** muda a espécie/forma e, consequentemente, os atributos-base utilizados no cálculo.
- **Hyper Training:** altera os atributos individuais considerados pelo cálculo.

Logo, o CP pode mudar por causas diferentes. O valor exibido não deve ser tratado como atributo primário armazenado sem contexto.

Fonte oficial: [Central de Ajuda — Powering Up Pokémon](https://scopelyexplore.helpshift.com/hc/en/5-pokemon-go/faq/1121-powering-up-pokemon/).

## 7. O que essa referência significa para o Digimongo

A documentação atual de captura do Digimongo define CP como um dado exibido no encontro e salvo na instância capturada. O Dorimon de teste possui CP inicial 10. Ainda não existe ali um contrato de nível individual, IVs ou fórmula de crescimento de CP.

A referência do Pokémon GO permite identificar as responsabilidades que precisarão existir caso o Digimongo adote uma progressão semelhante.

### 7.1 Separar as duas progressões

Não misturar o nível do jogador com o nível individual do Digimon.

- **Nível do jogador:** progressão geral da conta, com PE e desbloqueios próprios.
- **Nível do Digimon:** progressão de cada instância capturada, com crescimento individual.
- O nível do jogador pode impor limites de fortalecimento, mas não deve ser usado como substituto do nível de cada Digimon.

### 7.2 CP como valor derivado

Caso o Digimongo adote cálculo dinâmico, o CP deve ser derivado de dados consistentes:

1. Atributos-base da espécie e forma atual.
2. Atributos individuais da instância, caso exista uma mecânica equivalente a IV.
3. Nível individual da instância.
4. Uma curva/multiplicador de crescimento definida pelo jogo.

O cálculo deve acontecer em um helper puro, não em componentes de interface. Os atributos-base devem pertencer aos dados de espécie; os atributos individuais e o nível devem pertencer à instância capturada.

Não é necessário copiar os nomes ou a fórmula de Pokémon GO literalmente. O CP do Digimongo deve refletir os atributos e o balanceamento próprios do jogo. A fórmula de Pokémon GO é uma referência técnica, não uma decisão de design já aprovada.

### 7.3 Evolução equivalente

Se a digivolução mudar a forma de um Digimon, a mudança deve ser tratada como alteração dos atributos-base da forma resultante. O nível individual e os atributos próprios da instância são conceitos diferentes e não devem ser confundidos com a nova forma.

### 7.4 Captura e dificuldade

O CP não precisa determinar automaticamente a dificuldade da captura. A documentação de captura já define que a dificuldade decorre dos parâmetros de captura da espécie, como quantidade de acertos, movimentação e risco de fuga. Uma relação entre CP e dificuldade exigiria uma regra de balanceamento explícita.

### 7.5 Decisões ainda não tomadas

Antes da implementação, será necessário decidir:

- Curva e limite de nível do jogador.
- Curva e limite de nível individual do Digimon.
- Como o jogador ganha experiência.
- Qual ação ou recurso fortalece cada Digimon.
- Se haverá atributos individuais equivalentes a IVs e como poderão evoluir.
- Fórmula e escala de CP próprias do Digimongo.
- Como digivolução, formas alternativas e atributos-base interagem com CP.
- Se há limites de fortalecimento condicionados ao nível do jogador.

**Estado atual:** pesquisa e referência documentadas. Nenhuma regra de progressão ou fórmula de CP foi implementada ou aprovada para o Digimongo.

## 8. Fontes

### Fontes oficiais

- [Pokémon GO — Detalhes da atualização da jornada de níveis (2025)](https://pokemongo.com/pt-BR/news/pgo-leveling-update-details-2025)
- [Pokémon GO Help Center — Powering Up Pokémon](https://scopelyexplore.helpshift.com/hc/en/5-pokemon-go/faq/1121-powering-up-pokemon/)
- [Pokémon GO Help Center — How do I level up and earn medals?](https://scopelyexplore.helpshift.com/hc/en/5-pokemon-go/faq/1088-how-do-i-level-up-and-earn-medals/)
- [Pokémon GO Help Center — What is Hyper Training?](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/5103-what-is-hyper-training/?hl=eng)
- [Pokémon GO — Hyper Training e GO Pass: Into the Wild 2026](https://pokemongo.com/en/news/into-the-wild-2026)

### Referências técnicas da comunidade

- [Pokémon GO Hub — CP Calculator e fórmula](https://db.pokemongohub.net/tools/cp-calculator)
- [Go Silph — Level 40 to 50: Is XL Candy Worth It? (18 set. 2026)](https://gosilph.com/guides/level-40-to-50-xl-candy)

A documentação oficial é a referência para regras de progressão, recursos e limitações publicadas pela desenvolvedora. A fórmula matemática do CP, os valores de CPM e comparações numéricas são referências técnicas obtidas de ferramentas e pesquisas comunitárias que analisam os dados do jogo.
