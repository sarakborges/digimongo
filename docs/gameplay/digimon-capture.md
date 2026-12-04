# Encontro e captura de Digimons

**Status:** especificação funcional para a primeira versão  
**Escopo:** encontro no mapa, minigame de captura e aquisição para a coleção

## 1. Objetivo

Definir a primeira mecânica de captura do Digimongo.

A captura não utiliza Pokébolas, itens ou combate. O jogador seleciona um Digimon encontrado no mapa e participa de um minigame no qual precisa manter o ponteiro ou o toque sobre a hitbox do Digimon enquanto uma barra de progresso é preenchida.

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
        +-------------------------------+
        |                               |
        v                               v
Ponteiro pressionado              Tempo limite chega
sobre a hitbox?                   a zero?
        |                               |
        v                               v
Barra progride                    Captura falha
        |
        v
Barra chega a 100%?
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
   DATA CAUGHT! + RETURN TO MAP
               |
               v
      Jogador retorna ao mapa
```

## 3. Entrada no minigame

1. Digimons aparecem no mapa como entidades selecionáveis.
2. O jogador toca ou clica em um Digimon.
3. A tela de captura é aberta.
4. A interface apresenta, inicialmente:
   - Nome do Digimon.
   - CP (Combat Power).
   - Sprite ou representação visual do Digimon.
   - Barra de progresso da captura.
   - Tempo restante.
5. O Digimon começa seu padrão de movimento conforme a configuração da espécie.

Não é necessário apresentar outros atributos nesta primeira versão.

## 4. Mecânica de captura

### 4.1 Objetivo

O jogador deve manter o mouse pressionado ou o dedo em contato com a tela enquanto o ponteiro estiver dentro da hitbox do Digimon.

A barra progride enquanto as duas condições forem verdadeiras:

- O botão do mouse ou contato de toque está ativo.
- A posição atual do ponteiro/toque está dentro da hitbox do Digimon.

O progresso é interrompido quando o jogador solta o botão ou quando o ponteiro/toque deixa a hitbox.

**Comportamento proposto para o progresso:** ao interromper a interação, a barra permanece no valor atual; ela não volta a zero nem diminui. O jogador pode voltar a pressionar sobre o Digimon e continuar de onde parou.

### 4.2 Barra de progresso

A terminologia da interface deve ser consistente: a mecânica é chamada de **capture** em toda a experiência. O título da barra é **CAPTURE PROGRESS**; não usar “synchronization” como nome alternativo para o mesmo processo.

- O progresso vai de 0% a 100%.
- A barra aumenta de acordo com a taxa configurada para a espécie.
- A taxa é aplicada somente enquanto a interação válida estiver ativa.
- Ao alcançar 100%, a captura é concluída imediatamente, desde que o tempo limite ainda não tenha expirado.

### 4.3 Controles

A mecânica deve funcionar com:

- Mouse: pressionar e manter o botão principal.
- Touchscreen: tocar e manter o dedo sobre o Digimon.

A hitbox deve acompanhar o Digimon durante todo o movimento. A interação não deve depender de acertar pixels visíveis do sprite; seu tamanho é configurável e pode ser ligeiramente maior que a arte para manter a captura utilizável em telas pequenas.

## 5. Tempo limite

Cada Digimon possui seu próprio tempo máximo para completar a captura.

- O cronômetro começa quando o minigame é iniciado.
- O tempo restante deve ficar visível durante o minigame.
- Se a barra atingir 100% antes do fim do tempo, a captura é bem-sucedida.
- Se o tempo chegar a zero antes da conclusão, a tentativa falha.

O limite é definido por espécie, permitindo que Digimons mais simples tenham janelas maiores e Digimons mais difíceis tenham janelas menores.

**Regra recomendada:** o cronômetro continua avançando mesmo quando o jogador não está pressionando o Digimon. O limite representa o tempo total disponível para concluir o encontro, não apenas o tempo de interação válida.

## 6. Movimentação do Digimon

O Digimon se movimenta em duas dimensões dentro da área delimitada da tela. A hitbox acompanha a posição horizontal e vertical do sprite.

### 6.1 Limites da área

- A área útil considera a largura e a altura da hitbox.
- O Digimon não pode atravessar os limites nem desaparecer pelas bordas durante uma tentativa ativa.
- Nos padrões com direção contínua, a direção é refletida ao alcançar uma borda.
- A posição é recalculada quando a área muda de tamanho, mantendo o Digimon dentro dos limites.
- Nenhum padrão pode teletransportar o sprite entre posições.

### 6.2 Padrões de movimento

Cada espécie utiliza um padrão configurado independentemente:

#### Estacionário (`stationary`)

O Digimon permanece no centro da área durante todo o minigame.

#### Horizontal (`horizontal`)

O Digimon se desloca da direita para a esquerda e retorna ao atingir as bordas laterais. Não altera sua posição vertical.

#### Vertical (`vertical`)

O Digimon se desloca entre as bordas superior e inferior. Não altera sua posição horizontal.

#### Diagonal (`diagonal`)

O Digimon se desloca diagonalmente. Cada eixo reflete sua direção de forma independente ao alcançar uma das bordas.

#### Misto (`mixed`)

O Digimon alterna entre direções horizontais, verticais e diagonais. A direção é escolhida novamente em intervalos configuráveis.

#### Caótico (`chaotic`)

O Digimon recebe uma direção aleatória em intervalos curtos, com mudanças abruptas de trajetória. A velocidade também pode variar.

#### Imprevisível (`unpredictable`)

O Digimon escolhe pontos aleatórios dentro da área e se desloca em direção a eles. A trajetória muda suavemente e um novo destino pode ser escolhido antes de alcançar o anterior.

### 6.3 Velocidade, pausas e limites

- Todos os padrões móveis usam a menor dimensão de percurso disponível como referência de velocidade, mantendo o comportamento proporcional em telas de formatos diferentes.
- A velocidade e sua faixa são expressas como porcentagem dessa dimensão percorrida por segundo.
- Padrões misto, caótico e imprevisível podem variar a velocidade e incluir pausas.
- As pausas são limitadas pela faixa configurada para a espécie.
- Redimensionar a tela não deve deslocar o sprite para fora da área nem dessincronizar a hitbox.

## 7. Configuração individual por espécie

As características de captura devem ficar em dados/configuração, não espalhadas por condições específicas no código de cada espécie.

| Propriedade | Descrição |
| --- | --- |
| `capture_rate` | Taxa de preenchimento da barra, em pontos percentuais por segundo de interação válida. |
| `capture_time_limit` | Tempo máximo para concluir a captura, em segundos. |
| `movement_pattern` | Padrão: `stationary`, `horizontal`, `vertical`, `diagonal`, `mixed`, `chaotic` ou `unpredictable`. |
| `movement_speed` | Percentual da menor dimensão de percurso útil percorrida por segundo. |
| `movement_speed_range` | Faixa mínima/máxima desse percentual, usada pelos padrões dinâmicos. |
| `movement_frequency` | Intervalo, em segundos, entre mudanças de direção ou destino nos padrões dinâmicos. |
| `movement_pause_duration` | Faixa mínima/máxima da duração das pausas, em segundos, nos padrões dinâmicos. |
| `hitbox_size` | Dimensões da área interativa em pixels CSS. |

Parâmetros que não se aplicam ao padrão escolhido podem ser omitidos ou ignorados.

### 7.1 Perfis ilustrativos

A tabela abaixo exemplifica como os parâmetros podem produzir dificuldades diferentes. Os valores são provisórios e não representam balanceamento definitivo.

### 7.2 Configuração implementada no protótipo

A primeira espécie configurada para validar o ciclo é **Dorimon**:

| Propriedade | Valor inicial |
| --- | ---: |
| CP | 10 |
| Taxa de captura | 18 pontos percentuais por segundo |
| Tempo limite | 30 segundos |
| Padrão de movimento | Estacionário |
| Hitbox | 164 × 164 px |

Com interação contínua, a barra de Dorimon leva aproximadamente 5,6 segundos para completar. Esse é apenas um valor de protótipo, não um balanceamento final.

A implementação suporta os padrões estacionário, horizontal, vertical, diagonal, misto, caótico e imprevisível. Cada espécie pode combinar seu padrão com velocidade, faixa de variação, frequência de mudança e pausas próprias.

| Digimon | Padrão | Taxa de captura | Tempo limite | Comportamento |
| --- | --- | ---: | ---: | --- |
| Botamon | Estacionário | Alta | Longo | Permanece parado. |
| Koromon | Horizontal | Alta | Longo | Deslocamento lateral lento. |
| Agumon | Diagonal | Média | Médio | Deslocamento constante em diagonal. |
| Gabumon | Misto | Média | Médio | Alterna eixos e faz pausas curtas. |
| Devimon | Caótico | Baixa | Curto | Mudanças frequentes de direção e velocidade. |

Os valores definitivos devem ser ajustados por testes de jogabilidade.

### 7.3 Dificuldade como combinação de fatores

A dificuldade não deve ser determinada por um único atributo.

Ela resulta da combinação de:

1. **Taxa de captura:** quanto tempo de interação válida é necessário para preencher a barra.
2. **Movimentação:** o esforço necessário para manter o ponteiro sobre a hitbox.
3. **Tempo limite:** a janela total disponível para completar a barra.

Esses fatores devem ser independentes. Por exemplo, um Digimon pode se movimentar rapidamente, mas ter uma taxa de captura alta; outro pode permanecer parado, mas exigir mais tempo de interação.

O CP é exibido na interface, mas não deve determinar automaticamente a dificuldade sem uma regra de balanceamento específica.

## 8. Resultado de sucesso

Quando a barra atingir 100% antes do fim do tempo:

1. A captura é marcada como bem-sucedida.
2. Um brilho/flash branco é exibido na tela.
3. O sprite do Digimon desaparece durante o flash branco.
4. A captura é substituída por uma tela de sucesso em tela cheia.

5. A tela apresenta a confirmação, o Digimon adquirido e a ação **RETURN TO MAP**.
6. O encontro capturado é removido do mapa e o Digimon é adicionado à coleção.
7. O mapa só volta a ficar acessível depois que o jogador seleciona **RETURN TO MAP**.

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
- CP apresentado no encontro.
- Data/hora da aquisição.

A estrutura deve permitir adicionar outros atributos individuais futuramente.

### Persistência local da coleção

A coleção é salva separadamente do perfil, usando a chave `digimongo_collection` no `localStorage`. O valor é um array JSON de instâncias adquiridas.

Exemplo:

```json
[
  {
    "id": "encounter-id-1733333333333",
    "speciesId": "dorimon",
    "name": "Dorimon",
    "cp": 10,
    "capturedAt": 1733333333333
  }
]
```

Se o navegador não permitir a gravação, a instância continua disponível na sessão atual, mas não sobreviverá ao recarregamento. A confirmação deve informar quando a aquisição ficou salva apenas para a sessão.

A persistência é local ao navegador e não representa sincronização com servidor ou entre dispositivos.

## 9. Resultado de falha

A tentativa falha quando o cronômetro chega a zero antes de a barra atingir 100%.

O resultado funcional definido nesta etapa é que o jogador não adquire o Digimon naquela tentativa.

Comportamento definido para a primeira versão:

- O Digimon executa um fade-out para representar a fuga.
- Enquanto o Digimon desaparece, o painel de resultado entra com um crossfade; a mensagem e o botão também surgem com um deslocamento vertical sutil.
- A mensagem **THE DIGIMON RAN AWAY** e a ação **RETURN TO MAP** ficam agrupadas no centro, com espaçamento compacto.
- A ação **RETURN TO MAP** fecha a tentativa.
- O encontro permanece disponível no mapa, permitindo uma nova tentativa.
- Não há penalidade adicional além de perder a tentativa atual.

Não há consumo de itens nem alteração dos dados do encontro por causa de uma falha.

## 10. Estrutura lógica sugerida

A implementação deve manter responsabilidades separadas:

### Encontro no mapa

Responsável pela entidade encontrada, pela seleção do Digimon e pela disponibilidade daquele encontro no mapa.

### Minigame de captura

Responsável por:

- Exibir nome e CP.
- Controlar o cronômetro.
- Atualizar o padrão de movimento.
- Manter a hitbox sincronizada com o Digimon.
- Detectar a interação por mouse e toque.
- Atualizar a barra de progresso.
- Determinar sucesso ou falha.

### Configuração de captura

Responsável por fornecer os parâmetros específicos da espécie, sem acoplar o minigame a espécies concretas.

### Coleção

Responsável por receber a instância adquirida após o sucesso e disponibilizá-la na coleção do jogador.

O minigame não deve gerenciar diretamente regras futuras de batalha, composição ou evolução.

## 11. Estados do minigame

| Estado | Descrição |
| --- | --- |
| `INTRO` | Tela de captura aberta e dados do Digimon apresentados. |
| `ACTIVE` | Movimento, cronômetro, hitbox e interação habilitados. |
| `SUCCESS` | Barra completa; executar flash e transição de sucesso. |
| `FAILED` | Tempo esgotado antes da conclusão. |

A transição para `SUCCESS` ou `FAILED` deve ser definitiva para aquela execução do minigame: depois do resultado, a barra e o cronômetro não podem continuar sendo atualizados.

## 12. Critérios de aceite

- [ ] Selecionar um Digimon no mapa abre a tela de captura correspondente.
- [ ] A entrada na tela de captura usa a mesma transição de fade da abertura do mapa.
- [ ] Retornar da captura (por fuga ou sucesso) usa a mesma transição de fade antes de mostrar o mapa.
- [ ] A tela apresenta nome e CP agrupados à esquerda, tempo à direita e o título **CAPTURE PROGRESS** acima da barra.
- [ ] Mouse e touchscreen conseguem iniciar e manter a interação.
- [ ] A barra só progride com o ponteiro/toque pressionado dentro da hitbox.
- [ ] A hitbox acompanha o Digimon durante o movimento.
- [ ] Soltar ou sair da hitbox interrompe o progresso.
- [ ] O progresso pode ser retomado sem reiniciar a barra, conforme a regra proposta.
- [ ] O cronômetro usa o limite definido para a espécie.
- [ ] O cronômetro continua avançando durante toda a tentativa.
- [ ] A tentativa falha quando o tempo acaba antes de a barra completar.
- [ ] O resultado de fuga entra em crossfade enquanto o Digimon desaparece, sem aparecer abruptamente.
- [ ] A mensagem de fuga e o botão **RETURN TO MAP** permanecem agrupados no centro, sem distribuição excessiva pelo espaço vertical.
- [ ] A tentativa tem sucesso quando a barra chega a 100% antes do limite.
- [ ] O padrão estacionário mantém o Digimon parado.
- [ ] O padrão horizontal percorre o eixo X e reflete nas bordas laterais.
- [ ] O padrão vertical percorre o eixo Y e reflete nas bordas superior e inferior.
- [ ] O padrão diagonal percorre os dois eixos e reflete em cada borda.
- [ ] O padrão misto alterna entre trajetórias horizontais, verticais e diagonais.
- [ ] O padrão caótico altera direções e velocidades em intervalos curtos.
- [ ] O padrão imprevisível persegue destinos aleatórios sem teletransportar o Digimon.
- [ ] Todos os padrões respeitam os limites em X e Y e mantêm a hitbox alinhada ao sprite.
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

## 14. Limitações conhecidas do protótipo

- Os encontros do mapa ainda são gerados localmente como tokens de teste e não possuem persistência global.
- Ao recarregar o jogo, os encontros de teste são regenerados; portanto, um encontro já capturado pode ser representado novamente em outra sessão.
- A coleção do jogador é persistida localmente, mas não há conta remota ou sincronização entre dispositivos.
- A interface de coleção ainda não foi implementada; a tela de sucesso identifica o Digimon capturado, sem exibir contagem ou mensagem adicional de coleção.

## 15. Fora do escopo desta versão

- Pokébolas, dispositivos consumíveis ou outros itens de captura.
- Combate como pré-requisito para adquirir um Digimon.
- Minigames diferentes por espécie.
- Composição de Digimons.
- Genética, herança de atributos ou evolução.
- Regras definitivas de falha, repetição e penalidade.
- Sincronização de encontros e coleções entre jogadores.
