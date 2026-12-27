# Encontro e captura de Digimons

**Status:** especificação funcional para a primeira versão  
**Escopo:** encontro no mapa, minigame de captura e aquisição para a coleção

## 1. Objetivo

Definir a primeira mecânica de captura do Digimongo.

A captura não utiliza Pokébolas, itens ou combate. O jogador seleciona um Digimon encontrado no mapa e participa de um minigame no qual precisa acertar uma quantidade configurada de cliques ou toques sobre a hitbox do Digimon. Cada acerto avança a barra; cada erro aumenta progressivamente a probabilidade interna de fuga.

A mecânica deve ser simples na primeira versão, mas configurável por espécie para permitir diferenças de dificuldade sem criar um minigame exclusivo para cada Digimon.

## 2. Ciclo principal

```text
Digimon aparece no mapa
        |
        v
Jogador seleciona o Digimon
        |
        v
Abre a tela de captura
        |
        v
Minigame começa
        |
        v
Jogador clica ou toca na arena
        |
        v
Clique dentro da hitbox?
        |
   +----+----+
   |         |
  Sim       Não
   |         |
   v         v
+1 acerto   +1 erro
   |         |
   v         v
Barra      Chance progressiva
avança     de fuga aumenta
   |         |
   +----+----+
        |
        v
Quantidade de acertos atingida?
        |
   +----+----+
   |         |
  Não       Sim
   |         |
   +-- volta  v
      ao   Flash branco
    minigame   |
               v
       Digimon desaparece
               |
               v
   Tela de captura bem sucedida
               |
               v
   DATA CAUGHT! + VIEW DIGIMON + RETURN TO MAP
               |
               v
      Jogador retorna ao mapa
```

O Digimon também pode fugir quando um erro dispara o risco acumulado de 100%. O jogador pode desistir manualmente pelo botão com ícone de personagem correndo no cabeçalho.

## 3. Entrada no minigame

1. Digimons aparecem no mapa como entidades selecionáveis.
2. O jogador toca ou clica em um Digimon.
3. A tela de captura é aberta.
4. A interface apresenta:
   - Nome do Digimon e CP.
   - Sprite ou representação visual do Digimon.
   - Barra de progresso, sem contador de cliques/acertos.
   - Uma dica em duas linhas: instrução de captura e aviso de que erros podem ocasionar fuga.
   - Ícone para desistir da captura e retornar ao mapa.
5. O Digimon começa seu padrão de movimento conforme a configuração da espécie.

## 4. Mecânica de captura

### 4.1 Objetivo

O jogador deve clicar ou tocar uma vez sobre o Digimon. Não é necessário manter o botão pressionado.

- Um clique/toque dentro da hitbox conta como um acerto.
- Um clique/toque fora da hitbox conta como erro.
- Cada erro aumenta a chance de fuga para o próximo erro.
- Se o Digimon não fugir, o erro não altera a quantidade de acertos nem a barra de progresso.
- Manter o ponteiro pressionado não gera acertos adicionais; cada acerto exige um novo clique ou toque.
- Cada clique/toque válido na arena respeita um intervalo mínimo de 400 ms; entradas durante esse intervalo são ignoradas e não contam como erros.

### 4.2 Barra de progresso

A terminologia da interface deve ser consistente: a mecânica é chamada de **capture** em toda a experiência. O título da barra é **CAPTURE PROGRESS**; não usar “synchronization” como nome alternativo para o mesmo processo.

- O progresso vai de 0% a 100%.
- Cada clique/toque correto acrescenta um acerto.
- A barra representa a proporção de cliques corretos em relação ao total configurado para a espécie, sem exibir contagem de cliques/acertos. O preenchimento deve animar explicitamente a cada acerto.
- Ao atingir a quantidade necessária, a captura é concluída imediatamente.

### 4.3 Controles

A mecânica deve funcionar com:

- Mouse: clicar uma vez com o botão principal.
- Touchscreen: tocar uma vez na tela.

A arena registra cliques/toques dentro e fora da hitbox. A hitbox acompanha o Digimon durante todo o movimento e pode ser ligeiramente maior que a arte para manter a captura utilizável em telas pequenas.

## 5. Risco de fuga

A probabilidade interna de fuga aumenta progressivamente a cada clique/toque fora da hitbox; esse risco não é exibido como número ou indicador na interface.

- O primeiro erro utiliza o incremento configurado pela espécie.
- Cada erro subsequente soma novamente esse incremento à chance do próximo erro.
- A chance é limitada a 100%.
- Após cada erro, é realizado um sorteio com a chance acumulada daquele erro.
- Se o sorteio falhar, a tentativa continua, mas o próximo erro terá uma chance maior.
- Ao atingir 100%, a fuga é garantida.
- A interface não exibe contagem de erros nem percentual ou indicador de risco de fuga.

Exemplo de Dorimon com incremento de 10 pontos percentuais: 10%, 20%, 30%... até 100% no décimo erro. O Digimon pode fugir antes, caso um dos sorteios anteriores seja bem-sucedido.

O jogador pode desistir a qualquer momento pelo ícone de personagem correndo no cabeçalho. Desistir encerra a tentativa e retorna ao mapa sem registrar fuga ou captura.

## 6. Movimentação do Digimon

O Digimon se movimenta em duas dimensões dentro da área delimitada da tela. A hitbox acompanha a posição horizontal e vertical do sprite.

### 6.1 Limites da área

- A área útil considera a largura e a altura da hitbox.
- O Digimon não pode atravessar os limites nem desaparecer pelas bordas durante uma tentativa ativa.
- A posição e a hitbox permanecem sincronizadas durante mudanças de direção e de destino.
- A posição e o destino são recalculados quando a área muda de tamanho.
- Nenhum comportamento pode teletransportar o sprite entre posições.

### 6.2 Movimentos elementares

Cada espécie define um array `movementPatterns`. O array informa quais movimentos direcionais estão disponíveis; não define quando ou como a direção muda.

#### Horizontal (`horizontal`)

Desloca o Digimon no eixo X.

#### Vertical (`vertical`)

Desloca o Digimon no eixo Y.

#### Diagonal (`diagonal`)

Desloca o Digimon simultaneamente nos eixos X e Y.

#### Ecoante (`echoing`)

Faz o Digimon piscar sem alterar sua posição. A opacidade alterna entre 20% e 75%. O acerto só é aceito quando a opacidade renderizada é de pelo menos 50%. Esse efeito é independente do deslocamento e pode ser combinado com qualquer movimento direcional.

Um array vazio (`[]`) mantém o Digimon parado. Um array com apenas `echoing` mantém o Digimon no centro enquanto ele pisca.

Exemplo:

```json
{
  "movementPatterns": ["horizontal", "vertical", "diagonal", "echoing"]
}
```

### 6.3 Trajetória de movimento

O campo opcional `movementTrajectory` define como a velocidade é aplicada nos eixos:

#### Linear (`linear`)

Mantém a velocidade constante durante cada trecho. Movimentos horizontais e verticais percorrem somente o respectivo eixo; movimentos diagonais seguem uma linha reta. Mudanças de direção são imediatas.

#### Curva (`curved`)

Os eixos X e Y têm componentes de velocidade independentes. Em movimentos diagonais, cada componente recebe uma velocidade própria. Ao mudar de direção ou velocidade, cada eixo acelera suavemente em direção ao novo valor, produzindo arcos e curvas em vez de quinas rígidas.

Quando omitido, o padrão é `linear` para `boundary` e `chaotic`. O comportamento `unpredictable` mantém sua trajetória suave para destinos quando a propriedade é omitida; pode receber `linear` explicitamente para seguir uma linha direta.

A trajetória não escolhe direções nem destinos: essa continua sendo a responsabilidade de `movementBehavior`. Os movimentos disponíveis continuam limitados por `movementPatterns`.

### 6.4 Comportamentos de movimento

O campo opcional `movementBehavior` define como e quando o Digimon escolhe outra direção ou destino. Quando omitido, o padrão é `boundary`.

#### Até a borda (`boundary`)

O Digimon mantém o movimento atual até atingir uma das bordas da arena. Ao colidir, escolhe outro movimento disponível em `movementPatterns` e segue para dentro da área. Se houver apenas um movimento direcional, ele inverte a direção no eixo atingido. Não usa `movementFrequency` para trocar de direção.

#### Caótico (`chaotic`)

O Digimon não precisa alcançar uma borda para mudar de direção. A cada `movementFrequency` segundos, escolhe outro movimento permitido. Com trajetória `linear`, a mudança é imediata; com trajetória `curved`, os eixos aceleram suavemente em direção às novas velocidades. O comportamento pode variar a velocidade usando `movementSpeedRange` e aplicar pausas usando `movementPauseDuration`.

#### Imprevisível (`unpredictable`)

O Digimon escolhe um destino aleatório compatível com o movimento selecionado e se desloca em direção a ele. Por padrão, usa uma curva suave; com `movementTrajectory: "linear"`, segue em linha direta. A cada `movementFrequency` segundos, pode escolher um novo destino antes de alcançar o anterior. Não teletransporta o sprite. A velocidade pode variar e podem ocorrer pausas entre mudanças de destino.

O elemento `echoing`, quando presente, funciona em paralelo aos três comportamentos e não participa da escolha de direção ou destino.

### 6.5 Velocidade, frequência e pausas

- `movementSpeed` define a velocidade-base como porcentagem da menor dimensão de percurso útil por segundo.
- `movementSpeedRange` define os limites mínimo e máximo da velocidade sorteada quando a direção ou o destino muda.
- `movementFrequency` define o intervalo, em segundos, entre mudanças nos comportamentos `chaotic` e `unpredictable`. Não controla o comportamento `boundary`.
- `movementPauseDuration` define a faixa de duração das pausas aleatórias após mudanças de direção ou destino.
- Redimensionar a tela não deve deslocar o sprite para fora da área nem dessincronizar a hitbox.

## 7. Configuração individual por espécie

As características de captura devem ficar em dados/configuração, não espalhadas por condições específicas no código de cada espécie.

| Propriedade                    | Descrição                                                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `clicksRequired`               | Quantidade de acertos necessários para concluir a captura. Deve ser um inteiro positivo.                                                                        |
| `missEscapeChanceIncrease`     | Incremento da chance de fuga por erro, entre 0 e 1. A chance aplicada em cada erro é o total de erros acumulados multiplicado pelo incremento, limitada a 100%. |
| `movementPatterns`             | Array de movimentos elementares disponíveis: `horizontal`, `vertical`, `diagonal` e/ou `echoing`. Array vazio significa parado.                                 |
| `movementTrajectory`           | Trajetória: `linear` (padrão) ou `curved`, com exceção do `unpredictable`, que mantém curva suave por padrão.                                                   |\n| `movementBehavior`             | Regra de transição: `boundary` (padrão), `chaotic` ou `unpredictable`.                                                                                          |
| `movementSpeed`                | Percentual da menor dimensão de percurso útil percorrida por segundo.                                                                                           |
| `movementSpeedRange`           | Faixa mínima/máxima desse percentual, sorteada quando a direção ou o destino muda.                                                                              |
| `movementFrequency`            | Intervalo, em segundos, entre mudanças nos comportamentos `chaotic` e `unpredictable`.                                                                          |
| `movementPauseDuration`        | Faixa mínima/máxima da duração das pausas, em segundos, após mudanças de direção ou destino.                                                                    |
| `hitboxWidth` / `hitboxHeight` | Dimensões da área interativa em pixels CSS.                                                                                                                     |

Todos os parâmetros de captura são independentes por espécie. Não existe cronômetro ou limite de tempo para a tentativa.

### 7.1 Perfis ilustrativos

A tabela abaixo exemplifica como os parâmetros podem produzir dificuldades diferentes. Os valores são provisórios e não representam balanceamento definitivo.

### 7.2 Configuração implementada no protótipo

A primeira espécie configurada para validar o ciclo é **Dorimon**:

| Propriedade                           |         Valor inicial |
| ------------------------------------- | --------------------: |
| Acertos necessários                   |    5 cliques corretos |
| Incremento da chance de fuga por erro | 10 pontos percentuais |
| Padrão de movimento                   |          Estacionário |
| Hitbox                                |          164 × 164 px |

Dorimon exige 5 cliques corretos para completar a barra. Cada erro aumenta em 10 pontos percentuais a chance aplicada ao erro seguinte: 10% no primeiro, 20% no segundo e assim por diante, até 100% no décimo erro.

A implementação usa os movimentos elementares horizontal, vertical, diagonal e ecoante, combináveis no array `movementPatterns`. O campo `movementTrajectory` define trechos retos ou curvas com velocidades independentes em X/Y; `movementBehavior` controla se a direção muda na borda, em intervalos caóticos ou seguindo destinos imprevisíveis. O ecoante mantém o alvo centralizado e só permite acertos quando a opacidade atinge pelo menos 50%. Cada espécie pode configurar velocidade, variação, frequência e pausas.

| Digimon | Movimentos                           | Comportamento   | Comportamento esperado                        |
| ------- | ------------------------------------ | --------------- | --------------------------------------------- |
| Botamon | `[]`                                 | `boundary`      | Permanece parado.                             |
| Koromon | `horizontal`                         | `boundary`      | Vai até a borda e retorna.                    |
| Agumon  | `horizontal`, `vertical`, `diagonal` | `boundary`      | Troca de movimento ao alcançar uma borda.     |
| Gabumon | `horizontal`, `vertical`, `diagonal` | `chaotic`       | Troca de direção em intervalos curtos.        |
| Devimon | `horizontal`, `vertical`, `diagonal` | `unpredictable` | Persegue destinos que mudam antes da chegada. |

Os valores definitivos devem ser ajustados por testes de jogabilidade.

#### Ajuste por estágio

Digimons do estágio **Rookie** recebem um multiplicador de 1,5 sobre `movementSpeed` e, quando disponível, sobre `movementSpeedRange`, com velocidade efetiva mínima de 46 em ambos. Isso mantém os Rookies um pouco mais rápidos que os In-Training mais velozes sem aumentar acertos necessários ou risco de fuga. O ajuste é aplicado ao iniciar o minigame; os dados originais da espécie permanecem inalterados. Outros estágios usam os valores definidos na própria espécie.

### 7.3 Dificuldade como combinação de fatores

A dificuldade não deve ser determinada por um único atributo.

Ela resulta da combinação de:

1. **Quantidade de acertos:** quantos cliques corretos são necessários para preencher a barra.
2. **Movimentação:** o esforço necessário para acertar a hitbox enquanto o Digimon se move.
3. **Risco de fuga:** probabilidade interna acumulada a cada erro, sem indicador numérico na interface.

Esses fatores devem ser independentes. Um Digimon pode exigir muitos acertos, mas se movimentar pouco; outro pode exigir poucos acertos, mas ter movimentação difícil e incremento de risco mais alto.

O CP é exibido na interface, mas não deve determinar automaticamente a dificuldade sem uma regra de balanceamento específica.

## 8. Resultado de sucesso

Quando a barra atingir 100%:

1. A captura é marcada como bem-sucedida.
2. Um brilho/flash branco é exibido na tela.
3. O sprite do Digimon desaparece durante o flash branco.
4. A captura é substituída por uma tela de sucesso em tela cheia.
5. A tela apresenta a confirmação, o Digimon adquirido e duas ações empilhadas: **VIEW DIGIMON** acima e **RETURN TO MAP** abaixo.
6. **VIEW DIGIMON** abre diretamente os detalhes da instância recém-capturada.
7. **RETURN TO MAP** retorna ao mapa e utiliza o estilo secundário do sistema de botões.
8. O encontro capturado é removido do mapa e o Digimon é adicionado à coleção.
9. O mapa só volta a ficar acessível depois que o jogador seleciona **RETURN TO MAP**; ao selecionar **VIEW DIGIMON**, os detalhes da captura ficam visíveis.

### Mensagem de confirmação

Texto de referência:

```text
DATA CAUGHT!
```

A redação final pode ser refinada, mas a confirmação deve comunicar claramente que o Digimon foi adquirido.

### Aquisição

A captura bem-sucedida cria uma instância pertencente ao jogador na coleção.

A instância preserva, no mínimo:

- Identificador único da instância.
- Identificador da espécie.
- Nome apresentado no encontro.
- Data/hora da aquisição.
- Level, IVs individuais e ataques sorteados e persistidos pelo servidor quando o spawn é criado.

O CP exibido durante a captura e na coleção é derivado no momento da apresentação a partir dos atributos-base da espécie, do level e dos IVs. Ele não integra o objeto do encontro nem o registro persistido da coleção.

### Recompensa da captura: Digimon, Codes e progressão

Uma captura bem-sucedida adiciona a instância à coleção e concede as recompensas calculadas pelo backend:

- **1 Species Code** da espécie capturada.
- **1–2 Code Fragments**, sorteados no intervalo inclusivo definido por `codeFragmentDrop` na configuração da espécie. Todas as 21 espécies In-Training atuais usam esse intervalo.
- **100 Digital Energy**, adicionadas ao saldo global do perfil.
- **100 EXP base**, além dos bônus de primeira captura da espécie, atividade diária e captura sem erros descritos em [Progressão do jogador e dos Digimons](digimon-progression.md).
- Uma chance de descobrir o Pattern da espécie, caso ainda não tenha sido descoberto.

O backend calcula e persiste esses valores na mesma transação da captura. A tela de sucesso apresenta o resultado retornado; não sorteia nem recalcula recompensas. Repetir a captura não pode conceder recursos novamente.

Field Codes e Attribute Codes fazem parte do contrato de captura. O backend calcula os drops a partir dos Fields e do Attribute da espécie, persiste os saldos e devolve cada recompensa no resultado da captura. O cliente apenas apresenta os valores retornados.

Digital Energy não é um Code e não varia conforme a espécie. Uma captura fracassada ou cancelada não concede instância nem recompensas.

### Persistência da coleção

A coleção, o perfil e as recompensas são persistidos no backend e associados à conta autenticada. O servidor identifica o jogador pelo access token; o cliente não envia o ID do usuário nem calcula recompensas.

O encontro mantém os dados de gameplay gerados no nascimento do spawn. Level, IVs e ataques apresentados no mapa são os mesmos persistidos na instância capturada. A captura envia o identificador do spawn e o booleano `noErrors`, que informa se o minigame terminou sem erros. O backend valida se o spawn foi entregue à conta e se a última posição registrada nos 45 segundos anteriores está a até 80 metros. Após a expiração, uma instância já apresentada ainda pode ser finalizada por uma tolerância de 5 minutos; nesse período, ela não volta a aparecer nos snapshots do mundo. O valor do bônus é calculado no servidor: quando `noErrors` é verdadeiro, são concedidos 50 EXP adicionais. O cliente não envia quantidades nem calcula recompensas.

A resposta de `POST /api/players/captures` contém somente `digimon` (a nova instância), `rewards` (o resumo para a tela de sucesso), `profile` (o perfil atualizado) e `spawnExpiresAt` (o vencimento usado para descartar o encontro localmente). A rota não devolve `state` nem a coleção completa; o frontend insere o novo Digimon no estado local, preservando os demais registros já carregados.

A posição é atualizada pelo mapa a cada 15 segundos e quando o jogador retorna à aba do jogo. A coleta de Access Points exige a mesma posição recente e distância máxima de 80 metros.

Quando um encontro foge durante o minigame, o frontend envia `POST /api/spawns/dismiss` com `spawnId`. O backend valida se o spawn foi apresentado à conta, registra o descarte até a expiração, deixa de retorná-lo em consultas seguintes e rejeita tentativas diretas de captura daquele spawn. O estado é persistido no backend, não no `localStorage` nem pelo PATCH genérico.

A tela de sucesso apenas apresenta o resultado confirmado pelo servidor. Repetir a mesma captura não pode gerar uma segunda instância nem duplicar recompensas.

## 9. Resultado de falha

A tentativa falha quando um erro dispara a chance progressiva de fuga.

O jogador não adquire o Digimon naquela tentativa.

Comportamento definido para a primeira versão:

- O Digimon executa um fade-out contínuo de 760 ms para representar a fuga.
- Depois que o sprite termina de desaparecer, o painel de resultado entra com fade-in; a mensagem e o botão também surgem com um deslocamento vertical sutil.
- A mensagem **IT RAN AWAY!** e a ação **RETURN TO MAP** ficam agrupadas no centro, com espaçamento compacto.
- O texto complementar é **The Digimon fled before you could capture its data.**
- A ação **RETURN TO MAP** fecha a tentativa.
- Quando a animação de fuga termina e o Digimon desaparece da arena, o token correspondente também é removido do mapa.
- Não há penalidade adicional além de perder a tentativa atual.

A desistência voluntária não exibe a mensagem de fuga: o botão com ícone de personagem correndo retorna diretamente ao mapa.

## 10. Estrutura lógica sugerida

A implementação deve manter responsabilidades separadas:

### Encontro no mapa

Responsável pela entidade encontrada, pela seleção do Digimon e pela disponibilidade daquele encontro no mapa.

### Minigame de captura

Responsável por:

- Exibir nome e CP.
- Atualizar o padrão de movimento.
- Manter a hitbox sincronizada com o Digimon.
- Detectar cliques e toques individuais dentro ou fora da hitbox.
- Contabilizar acertos e atualizar a barra de progresso.
- Aumentar a chance de fuga a cada erro.
- Determinar sucesso ou fuga.
- Permitir desistir e retornar ao mapa.

### Configuração de captura

Responsável por fornecer os parâmetros específicos da espécie, sem acoplar o minigame a espécies concretas.

### Coleção

Responsável por receber a instância adquirida após o sucesso e disponibilizá-la na coleção do jogador.

O minigame não deve gerenciar diretamente regras futuras de batalha, composição ou evolução.

## 11. Estados do minigame

| Estado    | Descrição                                               |
| --------- | ------------------------------------------------------- |
| `INTRO`   | Tela de captura aberta e dados do Digimon apresentados. |
| `ACTIVE`  | Movimento, hitbox e interação habilitados.              |
| `SUCCESS` | Barra completa; executar flash e transição de sucesso.  |
| `FAILED`  | Um erro disparou a chance progressiva de fuga.          |

A transição para `SUCCESS` ou `FAILED` deve ser definitiva para aquela execução do minigame: depois do resultado, a barra e os acertos não podem continuar sendo atualizados. A fuga só apresenta o painel de resultado depois da animação de saída do Digimon.

## 12. Critérios de aceite

- [ ] Selecionar um Digimon no mapa abre a tela de captura correspondente.
- [ ] A entrada na tela de captura usa a mesma transição de fade da abertura do mapa.
- [ ] Retornar da captura (por fuga ou sucesso) usa a mesma transição de fade antes de mostrar o mapa.
- [ ] O nome do Digimon e o CP ficam centralizados no cabeçalho, com o ícone de desistência alinhado à esquerda.
- [ ] A arena aparece acima da barra de progresso e das duas linhas de dica.
- [ ] O preenchimento da barra é animado de forma perceptível após cada acerto.
- [ ] O espaço entre o cabeçalho e a arena é menor que o espaço entre a arena e o bloco de progresso/dicas.
- [ ] Os paddings superior e inferior são de pelo menos 84 px, respeitando também as safe areas.
- [ ] Em desktop, a aplicação usa uma grade de três colunas `1fr 320px 1fr`; a área central possui 320 × 640 px (limitada pela altura disponível), com mapa e UI sobrepostos dentro dela.
- [ ] A UI usa um canvas-base vertical de 320 × 640 px, escalado proporcionalmente para caber na área central sem escalar o mapa.
- [ ] O mapa ocupa a área central em resolução nativa, sem pixelização causada por `transform: scale()`.
- [ ] O MapLibre recalcula o tamanho do canvas quando as dimensões da área central mudam.
- [ ] O botão de desistência permanece ancorado na posição original do canto superior esquerdo da tela, independente do posicionamento do nome.
- [ ] Mouse e touchscreen registram cliques/toques individuais.
- [ ] Cada clique/toque dentro da hitbox conta exatamente um acerto.
- [ ] Manter o botão pressionado não gera acertos adicionais.
- [ ] A barra avança proporcionalmente à quantidade de acertos exigida para a espécie.
- [ ] A interface não exibe contador de cliques/acertos.
- [ ] Cada clique/toque fora da hitbox aumenta o risco aplicado ao próximo erro.
- [ ] A chance de fuga aumenta progressivamente e chega a 100% conforme o incremento configurado.
- [ ] Um erro que não provoca fuga mantém o progresso atual.
- [ ] A interface não exibe contagem de erros nem indicador ou percentual de risco de fuga.
- [ ] A dica apresenta uma segunda linha avisando que erros podem ocasionar fuga.
- [ ] Cliques/toques válidos respeitam um intervalo mínimo de 400 ms; entradas antecipadas são ignoradas sem contar como erro.
- [ ] Cada acerto provoca um flash amarelo com fade suave e remoção automática; cada erro provoca um flash vermelho com o mesmo comportamento.
- [ ] A barra de progresso anima o `transform` por transição CSS a cada acerto.
- [ ] A tela de sucesso só substitui a captura depois que o flash e a animação da barra terminarem.
- [ ] O ícone de desistência representa um personagem fugindo, permanece no canto superior esquerdo e usa posicionamento absoluto.
- [ ] Quando o Digimon foge, ele executa um fade-out de 760 ms; somente depois o painel e a mensagem de resultado surgem com fade-in.
- [ ] Não existe cronômetro nem limite de tempo para a captura.
- [ ] Um botão de ícone à esquerda do nome permite desistir e retornar ao mapa sem registrar fuga.
- [ ] Um array `movementPatterns` vazio mantém o Digimon parado.
- [ ] Os movimentos horizontal, vertical e diagonal respeitam seus eixos e os limites da arena.
- [ ] O comportamento `boundary` só troca de movimento ao alcançar uma borda.
- [ ] O comportamento `chaotic` pode mudar a direção antes de alcançar uma borda, nos intervalos configurados.
- [ ] `movementTrajectory: linear` mantém trechos retilíneos; `movementTrajectory: curved` suaviza as mudanças e permite velocidades independentes nos eixos X e Y.\n- [ ] O comportamento `unpredictable` segue destinos aleatórios com trajetória suave por padrão e pode mudar de destino antes da chegada.
- [ ] `movementSpeedRange` altera a velocidade nas mudanças de direção ou destino.
- [ ] `movementPauseDuration` permite pausas após mudanças de direção ou destino.
- [ ] O elemento `echoing` funciona em paralelo e só permite acertos a partir de 50% de opacidade.
- [ ] Todos os comportamentos respeitam os limites em X e Y e mantêm a hitbox alinhada ao sprite.
- [ ] O sucesso faz o Digimon desaparecer e executa um flash branco em tela cheia.
- [ ] Após o flash, é exibida a tela de captura bem-sucedida, sem retorno automático ao mapa.
- [ ] A tela de sucesso apresenta a confirmação e o botão **RETURN TO MAP**.
- [ ] O mapa só é exibido novamente após o jogador acionar **RETURN TO MAP**.
- [ ] O encontro capturado deixa de aparecer no mapa.
- [ ] O Digimon adquirido passa a fazer parte da coleção do jogador.
- [ ] Os parâmetros podem ser configurados por espécie sem lógica exclusiva no minigame.

## 13. Compatibilidade com sistemas futuros

A captura inicial deve ser uma porta de entrada para a coleção, não a definição de todo o sistema de dados de Digimon.

Em etapas futuras, o jogo poderá acrescentar:

- Batalhas contra Digimons selvagens.
- Coleta de dados durante análises e batalhas.
- Dados relacionados a atributos, habilidades e comportamento.
- Composição de novos Digimons a partir dos dados coletados.

Esses sistemas devem poder evoluir sem exigir a substituição da mecânica básica de encontro e captura descrita aqui.

## 14. Limitações conhecidas

- A posição vem da geolocalização do navegador/dispositivo. O backend verifica a idade e a distância informadas, mas um cliente modificado ou uma ferramenta de localização falsa pode enviar coordenadas adulteradas. A validação reduz ações acidentais ou tentativas baseadas apenas em IDs, mas não é prova criptográfica da presença física.
- O booleano `noErrors` também é informado pelo cliente. O backend calcula e concede os 50 EXP quando recebe `true`, mas não consegue auditar o minigame executado no navegador.
- O `PATCH /api/players/state` aceita somente preferências do perfil: nome, ordenação da coleção e páginas de introdução vistas. Coleção, recursos, nível dos Digimons, Digitamas, estatísticas e estado dos spawns não são aceitos nesse endpoint.
- Decomposição, Power Up, alteração de apelido e remoção/incubação de Digitamas usam ações autenticadas de domínio. O backend valida a propriedade da instância e persiste as alterações em transações. Cada operação com efeitos de gameplay usa chave de idempotência.
- A criação de Digitamas não é uma mutação livre do cliente. O inventário só poderá receber novas Digitamas por uma futura recompensa/origem validada no servidor; nenhum endpoint de descoberta arbitrária foi criado.
- A tela de coleção e seus detalhes continuam sendo responsabilidades próprias da experiência de coleção; a tela de sucesso apresenta apenas a instância e as recompensas da captura.

## 15. Fora do escopo desta versão

- Pokébolas, dispositivos consumíveis ou outros itens de captura.
- Combate como pré-requisito para adquirir um Digimon.
- Minigames diferentes por espécie.
- Composição de Digimons.
- Genética, herança de atributos ou evolução.
- Regras definitivas de falha, repetição e penalidade.
- Sincronização de encontros e coleções entre jogadores.

## 16. Recompensas de captura

Cada espécie define seu intervalo de **Code Fragments** em `codeFragmentDrop`, com valores inteiros mínimos e máximos inclusivos. A captura bem-sucedida sorteia uma quantidade dentro desse intervalo uma única vez, concede-a ao inventário global do jogador e registra a mesma quantidade na tela de recompensa.

A tela agrupa os resultados em **EXP**, **CODE** e **OTHER**, mas não exibe títulos entre os grupos. As categorias são diferenciadas somente pelo espaçamento vertical. A captura não gera toasts adicionais: a própria tela de recompensa apresenta os recursos concedidos. A lista de recompensas e os botões compartilham a mesma largura; um espaço maior separa a lista das ações.

## 17. Pattern drops

Cada espécie possui `patternDropChance`, uma probabilidade entre `0` e `1`. O valor padrão inicial das espécies é **0.05 (5%)**, podendo ser ajustado individualmente na definição de cada Digimon.

- O sorteio acontece somente após uma captura bem-sucedida e persistida.
- Se o perfil já contém o ID da espécie em `discoveredPatterns`, nenhum novo sorteio é realizado.
- Uma espécie só pode desbloquear seu Pattern uma vez por perfil.
- O desbloqueio é persistido junto com as demais recompensas da captura.
- Quando obtido, o Pattern aparece na tela de recompensas como **DIGIMON PATTERN — DISCOVERED**.
