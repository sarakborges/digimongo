# Progressão do jogador e dos Digimons

**Status:** decisões de design registradas em 2026-12-04.  
**Escopo:** níveis, XP, atributos, CP, fortalecimento por Data e diretrizes para Hyper Training futuro.

Este documento registra as decisões atuais para a progressão do Digimongo. A pesquisa de referência do Pokémon GO está em [pokemon-go-levels-and-cp.md](../research/pokemon-go-levels-and-cp.md).

## 1. Princípios definidos

- Manter separados o nível do jogador e o nível individual de cada Digimon.
- Usar o modelo de progressão por XP do Pokémon GO como referência próxima, sem reinventar a estrutura sem necessidade.
- O nível máximo individual de um Digimon será **50**.
- Manter os atributos, IVs e a fórmula de CP do Pokémon GO.
- Não implementar o bônus de Best Buddy.
- Usar **Data** no lugar dos doces do Pokémon GO para fortalecer Digimons.
- A captura concede a instância do Digimon à coleção e também recompensa o jogador com diferentes tipos de Data, incluindo Data específica da espécie.
- Os IVs de cada instância são definidos na captura. Uma mecânica futura de Hyper Training poderá aprimorá-los.

## 2. Progressão do jogador

O jogador progride acumulando XP em atividades do jogo, seguindo de perto a estrutura do Pokémon GO.

A intenção é preservar o modelo conhecido de XP e níveis, adaptando apenas o que for necessário às atividades próprias do Digimongo. Não há motivo definido para criar uma curva completamente diferente.

Ainda precisam ser especificados:
- Quais ações do Digimongo concedem XP e quanto cada uma concede.
- Se os requisitos de XP por nível serão copiados exatamente ou ajustados.
- O limite de nível do jogador e as recompensas/desbloqueios associados.
- Se existirão tarefas adicionais para determinados níveis.

O nível do jogador e o nível de um Digimon são progressões distintas. O XP da conta não deve ser confundido com a experiência ou o fortalecimento de uma instância individual.

## 3. Nível individual do Digimon

Cada Digimon capturado possui seu próprio nível.

- O nível máximo individual será **50**.
- O fortalecimento deve avançar em incrementos de **0,5 nível**, como no Pokémon GO.
- O nível individual participa diretamente do cálculo de CP e HP por meio do CPM correspondente.
- Não existe bônus equivalente a Best Buddy: o nível efetivo nunca recebe +1 por companheirismo.
- O nível do jogador pode limitar o nível até o qual os Digimons podem ser fortalecidos; os limites exatos por nível de jogador ainda precisam ser definidos.

### 3.1 Power Up

O Power Up aumenta o nível individual de um Digimon em 0,5.

O custo de doces do Pokémon GO será substituído por **Data**. A captura também gera Data, criando um ciclo entre explorar, capturar e fortalecer a coleção.

Ainda precisam ser definidos:
- Quais tipos de Data são exigidos por cada Power Up.
- Se o custo usa Data geral, Data da espécie ou uma combinação.
- Quantidades e escalonamento de custo por nível.
- Se haverá algum recurso secundário além de Data.
- Como tratar Digimons Lucky/raros ou outras condições especiais, caso existam.

## 4. Atributos, IVs, CP e HP

O Digimongo adotará os mesmos três atributos e a mesma estrutura matemática do Pokémon GO:

| Atributo | Função |
| --- | --- |
| Attack | Ataque; entra diretamente no cálculo de CP. |
| Defense | Defesa; entra no cálculo por raiz quadrada. |
| Stamina | Vigor; entra no cálculo por raiz quadrada e determina o HP. |

Cada espécie/forma terá seus próprios atributos-base. Cada instância capturada terá três IVs individuais:

- Attack IV: de 0 a 15.
- Defense IV: de 0 a 15.
- Stamina IV: de 0 a 15.

Os três IVs são definidos no momento da captura e permanecem como os valores iniciais daquela instância. A distribuição/probabilidade usada para gerar os IVs ainda será definida.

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

A fórmula matemática é a mesma; os atributos-base serão próprios de cada espécie e forma de Digimon, definidos pelo balanceamento do Digimongo.

### 4.3 Recalcular CP e HP

CP e HP precisam ser recalculados sempre que uma entrada do cálculo mudar, incluindo:
- Power Up / mudança de nível.
- Hyper Training futuro / mudança de IV efetivo.
- Mudança de espécie ou forma, caso a digivolução altere os atributos-base.

A regra de persistência do nível e dos IVs durante digivolução ainda precisa ser definida.

## 5. Captura e recompensa de materiais

Uma captura bem-sucedida concede duas recompensas independentes:

1. **O Digimon capturado:** uma nova instância é adicionada à coleção do jogador.
2. **Materiais de captura (nome provisório):** o jogador recebe recursos de espécie, de atributo e de campo/família, de acordo com a configuração daquele Digimon.

A recompensa não substitui a aquisição do Digimon. O jogador sempre recebe a instância capturada e os materiais definidos para aquela captura.

### 5.1 Categorias de materiais

Cada recompensa pode combinar três categorias:

| Categoria | Origem | Regra |
| --- | --- | --- |
| Material de espécie | Espécie específica capturada | Quantidade fixa de **1** por captura bem-sucedida. |
| Material de atributo | Atributo da forma/variante capturada, como Data, Vaccine ou Virus | Quantidade variável definida individualmente por Digimon. |
| Material de campo/família | Campo ou família temática, como Nature Spirits | Quantidade variável definida individualmente por Digimon. |

A palavra **Data** não deve ser usada como nome genérico definitivo do inventário: Data também é um dos atributos canônicos dos Digimons. Neste documento, "materiais" é apenas o termo provisório até a escolha do nome final.

### 5.2 Exemplos de recompensas por captura

As quantidades dos intervalos são inteiros inclusivos. Por exemplo, 1–3 significa que uma captura concede 1, 2 ou 3 unidades daquela categoria.

| Digimon capturado | Material de espécie | Material de atributo | Material de campo/família |
| --- | ---: | ---: | ---: |
| Dorumon | 1 material de Dorumon | 1–3 do atributo Data | 1–2 de Nature Spirits |
| Agumon | 1 material de Agumon | 2–5 do atributo Vaccine | 2–3 de Nature Spirits |

Esses exemplos definem a estrutura e os intervalos iniciais informados para as duas espécies. Não devem ser generalizados para todas as espécies: cada Digimon terá sua própria configuração de recompensas.

Os exemplos usam Dorumon com atributo Data e Agumon com atributo Vaccine. Os dois possuem associação com Nature Spirits. Algumas espécies e variantes podem possuir mais de um atributo ou campo; a configuração deve se referir à forma/variante efetivamente encontrada e declarar explicitamente quais materiais ela concede. Não presumir que todo campo associado ao Digimon gera recompensa.

### 5.3 Regras de concessão

- O material específico da espécie é sempre concedido exatamente uma vez por captura bem-sucedida.
- Cada categoria de atributo e de campo listada na configuração concede uma quantidade aleatória dentro do intervalo inclusivo definido.
- Uma categoria não configurada para aquele Digimon não é concedida.
- A regra de recompensa pertence ao domínio de captura/recompensas, não à tela de sucesso.
- Os resultados devem ser calculados uma vez por captura e persistidos junto ao inventário; reabrir a tela de sucesso não pode gerar materiais adicionais.
- A captura fracassada ou cancelada não concede Digimon nem materiais.
- Os custos de Power Up poderão consumir uma ou mais dessas categorias; a combinação e os valores ainda serão definidos.

### 5.4 Nome do sistema de materiais

O nome geral do recurso ainda não está decidido. **Fragmentos Digitais** é uma opção de trabalho promissora: permite nomear os materiais por espécie, atributo e campo sem confundir o inventário com o atributo Data.

Outras possibilidades a avaliar:
- **Digicode:** tem identidade mais ligada ao universo Digimon e sugere informação codificada.
- **Fragmentos Digitais:** comunica coleta e combinação de recursos; é amplo o suficiente para todas as categorias.
- **Essência Digital:** tem um tom mais orgânico/fantástico, mas menos próximo da estética de dados e sistemas.

"Chips" não será adotado como nome padrão. Até a decisão final, usar "materiais" ou "materiais de captura" na documentação e evitar fixar nomes de itens na interface ou no código.

Referências de classificação para os exemplos:
- [DORUmon — atributo Data e campo Nature Spirits](https://www.digimondb.com/digimon/dorumon)
- [Agumon — atributo Vaccine e campos associados](https://digidex.gg/digimon/agumon)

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

| Tema | Definido | Pendente |
| --- | --- | --- |
| Nível máximo do Digimon | 50 | — |
| Incremento de nível | 0,5 por Power Up | — |
| Atributos e fórmula de CP/HP | Mesmo modelo do Pokémon GO | Atributos-base por espécie/forma |
| Best Buddy | Não haverá bônus equivalente | — |
| IVs | Gerados na captura, três valores de 0 a 15 | Distribuição de geração |
| XP do jogador | Modelo próximo ao Pokémon GO | Ações, valores, curva exata e limite |
| Fortalecimento | Data substitui doces | Tipos e quantidades por Power Up |
| Recompensa da captura | Digimon + diferentes Data, incluindo Data da espécie | Tabela de recompensas e probabilidades |
| Hyper Training | Previsto, baseado no Pokémon GO | Item próprio ou NPC; requisitos e adaptação de elegibilidade/prazo |
| Digivolução | CP deve refletir os atributos-base da forma resultante | Persistência de nível e IVs na mudança de forma |

## 8. Separação de responsabilidades

A futura implementação deverá preservar os limites de domínio:

- **Dados da espécie/forma:** atributos-base de Attack, Defense e Stamina.
- **Instância capturada:** nível individual e IVs daquela instância.
- **Progressão do jogador:** XP, nível da conta e limites/desbloqueios.
- **Inventário de Data:** quantidades por categoria e espécie.
- **Power Up:** validação de custo, consumo de Data e aumento de 0,5 nível.
- **CP/HP:** helpers puros que calculam valores a partir dos atributos e CPM.
- **Recompensas de captura:** regra de domínio separada da interface.
- **Hyper Training:** sistema futuro separado do Power Up.

Componentes de interface não devem conter fórmulas, tabelas de CPM, tabelas de custo ou regras de recompensa.

**Estado atual:** decisões de design documentadas. Nenhum desses sistemas de progressão foi implementado nesta etapa.
