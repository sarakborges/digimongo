# Pesquisa: mapa, alcance e spawns do Pokémon GO

**Data da pesquisa:** 2026-12-03  
**Objetivo:** documentar o comportamento observado do Pokémon GO como referência para a futura camada geográfica do Digimongo.  
**Escopo atual do Digimongo:** mapa, GPS, marcador do jogador e protótipo local de tokens de teste. O protótipo ainda não implementa spawns persistentes ou sincronizados.

## 1. Resumo executivo

Pokémon GO não parece criar Pokémon aleatoriamente em volta de cada jogador. O modelo observado pela comunidade é baseado em **pontos de spawn geográficos persistentes**, com encontros controlados pelo servidor e apresentados aos jogadores que exploram aquela região.

O cliente combina pelo menos três elementos independentes:

1. **Mapa geográfico:** ruas, parques, água e outros elementos do mundo real.
2. **Jogador e raios de interação:** a posição GPS do avatar e círculos usados para indicar alcance.
3. **Entidades do jogo:** Pokémon selvagens com posições, horários de aparecimento e expiração próprios.

A recomendação para o Digimongo é reproduzir essa separação. Os Digimon devem pertencer ao mundo do jogo, e não à sessão individual do jogador.

## 2. Distâncias: o que cada número significa

É importante não tratar todos os raios como uma única distância.

| Distância | Uso                                                                                                                                             | Grau de confiança                                                                                        |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **50 m**  | Referência comunitária para a área de células S2 de nível 20 que intersectam o círculo de Pokémon selvagens ao redor do jogador.                | Pesquisa comunitária; não é um número publicado pela Niantic.                                            |
| **70 m**  | Em uma entrevista de 2023, o diretor do jogo mencionou o “círculo grande” de 70 m ao explicar um bug no qual Pokémon desapareciam ao sair dele. | Declaração contextual de 2023; não deve ser tratada como raio atual universal de captura ou de consulta. |
| **80 m**  | Raio-base oficial de interação com PokéStops e Ginásios.                                                                                        | Confirmado pela Niantic.                                                                                 |
| **630 m** | Distância comunitariamente observada para carregar/exibir células S2 de nível 16 com PokéStops e Ginásios no mapa.                              | Referência de engenharia reversa/comunidade, não especificação oficial.                                  |

### Interpretação correta

- A página oficial de ajuda identifica visualmente um círculo branco como a área em que Pokémon selvagens aparecem durante a exploração.
- A mesma página diferencia o círculo rosa, que representa a distância de interação com PokéStops e Ginásios.
- A documentação oficial consultada confirma 80 m como distância-base de interação com PokéStops e Ginásios.
- A documentação oficial consultada **não informa em metros o raio do círculo de aparição de Pokémon**. Os 50 m são uma referência derivada de observações comunitárias sobre células S2 de nível 20.
- Os 70 m da entrevista de 2023 são contexto sobre um comportamento de desaparecimento e não devem substituir automaticamente a referência de 50 m.

Fontes: [Map View — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/84-map-view/?l=en&p=web), [comunicado oficial sobre os 80 m](https://pokemongo.com/pt-BR/news/sep-taskforce-update), [entrevista com Michael Steranka (2023)](https://pokemongohub.net/post/interview/michael-steranka-from-niantic-talks-about-pokemon-spawn-radius-and-other-issues/), [referência comunitária sobre células e distâncias](https://9db.jp/pokego/data/3362).

## 3. Pontos de spawn

A pesquisa comunitária descreve os **Spawn Points** como localizações geográficas persistentes que podem gerar encontros selvagens.

Características observadas:

- O ponto de spawn pertence ao mapa, não a um jogador específico.
- Encontros são coordenados pelo servidor.
- O ponto possui horários ou janelas de aparecimento.
- O encontro fica visível por um intervalo e depois desaparece.
- Jogadores que visitam a mesma região durante a mesma janela podem encontrar o encontro associado àquele ponto.

Uma pesquisa publicada pelo Pokémon GO Hub em 2020 descreve pontos que geram encontros em minutos fixos de cada hora e documenta diferentes janelas de visibilidade (15, 30, 45 ou 60 minutos, incluindo intervalos em que um encontro pode ficar oculto).

**Limitação:** esses detalhes vêm de pesquisa comunitária e análise de dados do aplicativo, não de uma especificação pública da Niantic. São observações históricas; não presumir que todos os spawns atuais obedeçam aos mesmos intervalos ou durações. Eventos, temporadas e mudanças do servidor podem alterar o comportamento.

Fontes: [Researching Pokémon GO Spawn Mechanics](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/), [How Pokémon GO Spawn Points Work](https://pokemongohub.net/post/guide/pokemon-go-spawn-points-guide/).

## 4. Células geográficas S2

A comunidade identificou usos de diferentes níveis de células S2 no Pokémon GO. Para esta pesquisa, os níveis de maior interesse são:

| Nível S2 | Uso observado                                                       |
| -------- | ------------------------------------------------------------------- |
| **L16**  | Cobertura/consulta de elementos do mapa, como PokéStops e Ginásios. |
| **L17**  | Restrições de distribuição de PokéStops.                            |
| **L20**  | Localização de pontos de spawn de Pokémon.                          |

O mapeamento comunitário associa os pontos de spawn ao centro de células S2 L20. Também descreve a área de Pokémon selvagens por meio das células L20 que intersectam o círculo de referência de 50 m.

Isso é útil para entender como um jogo pode dividir o planeta em regiões pesquisáveis sem fazer uma busca global a cada movimento do jogador.

**Não confundir:**

- O nível da célula define a granularidade espacial.
- O raio define uma área ao redor do jogador.
- A cobertura de uma área por células pode incluir células que apenas intersectam o círculo, mesmo quando o centro da célula está fora dele.

Fontes: [A Comprehensive Guide to S2 Cells and Pokémon GO](https://pokemongohub.net/post/featured/comprehensive-guide-to-s2--cells-pokemon-go/), [S2 Cells and Pokémon GO](https://pokemongohub.net/post/wiki/s2-cells-pokemon-go/), [referência ilustrada de alcance e células](https://9db.jp/pokego/data/3362).

## 5. Biomas, clima e eventos

A Niantic confirma que o ambiente influencia os Pokémon encontrados. A documentação oficial cita, por exemplo:

- Florestas: tendência a Pokémon de grama e inseto.
- Praias e ambientes aquáticos: tendência a Pokémon de água.
- Montanhas: tendência a Pokémon terrestres.
- Chuva: aumenta a frequência de Pokémon de água, elétricos e insetos.

Temporadas e eventos também podem alterar quais espécies aparecem, inclusive fora de seus ambientes habituais.

O Digimongo pode usar dados geográficos abertos como sinal para seus próprios habitats, mas não deve presumir que reproduzir tags do OpenStreetMap reproduzirá exatamente os biomas internos do Pokémon GO.

Fonte: [How do I find specific Pokémon? — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS).

## 6. O menu Nearby não é o sistema de spawn

O menu **Nearby** é uma interface de descoberta separada da renderização de todos os encontros selvagens no mapa.

A ajuda oficial informa que Pokémon mostrados na seção de Pokémon selvagens do Nearby podem ser encontrados perto de PokéStops da região. O jogador pode selecionar um deles e visualizar a PokéStop associada no mapa.

Para o Digimongo, isso pode inspirar um radar/lista de Digimon próximos no futuro, mas não é necessário para a primeira versão de spawns no mapa.

Fonte: [How do I find specific Pokémon? — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS).

## 7. Arquitetura recomendada para o Digimongo

### 7.1 Separar mundo, jogador e encontros

**Mundo**

- Base cartográfica do OpenStreetMap.
- Dados de habitat/ambiente derivados de fontes geográficas.
- Pontos de spawn persistentes, independentes dos jogadores.

**Jogador**

- Posição recebida pela Geolocation API.
- Atualizações de posição tratadas com tolerância a ruído do GPS.
- Consulta dos encontros próximos à posição atual.

**Encontro**

- ID do ponto de spawn.
- Espécie de Digimon.
- Coordenadas do encontro.
- Início e expiração.
- Estado de disponibilidade.
- Regra de seleção/seed, quando aplicável.

### 7.2 Modelo de dados conceitual

`SpawnPoint`

- `id`
- `latitude`
- `longitude`
- `habitat` ou conjunto de tags ambientais
- `spawnProfileId`
- `enabled`

`SpawnInstance`

- `id`
- `spawnPointId`
- `digimonId`
- `startsAt`
- `expiresAt`
- `seed` ou identificador da seleção global
- `status`

`SpawnProfile`

- pool de espécies possíveis
- pesos/probabilidades
- regras por habitat
- regras por horário
- modificadores de clima/evento

Os nomes são conceituais; não exigem criar essas tabelas agora.

### 7.3 Ciclo de consulta

1. O servidor mantém ou calcula os encontros ativos em pontos de spawn.
2. O cliente envia a posição atual e, futuramente, a cobertura geográfica relevante.
3. O servidor encontra pontos em células próximas e devolve apenas encontros dentro da área de pré-busca.
4. O cliente calcula a distância geodésica e decide o que renderizar e o que pode ser selecionado.
5. Encontros expiram de acordo com o horário do servidor, não com timers individuais do navegador.

A posição dos encontros deve ser fixa e compartilhada entre jogadores. Não gerar novas coordenadas aleatórias a cada atualização do GPS.

### 7.4 S2 ou outra indexação espacial

Para aproximar a organização observada no Pokémon GO, S2 é uma opção coerente. A primeira versão pode usar células S2 L20 para granularidade dos pontos de spawn e consultar células que intersectam a área de interesse.

A implementação deve encapsular a indexação espacial atrás de uma interface, para permitir trocar a biblioteca ou estratégia sem alterar as regras de spawn.

Não carregar todos os pontos do mundo no navegador. Consultar somente a região relevante e manter uma pequena margem de pré-busca para evitar lacunas durante a movimentação.

## 8. Parâmetros iniciais propostos

Os valores abaixo são **decisões de produto para um protótipo**, não uma afirmação de que o Pokémon GO usa esses mesmos parâmetros.

| Parâmetro                           | Ponto de partida | Observação                                                                               |
| ----------------------------------- | ---------------: | ---------------------------------------------------------------------------------------- |
| Raio de exibição/seleção de Digimon | 50 m             | Inspirado na referência comunitária de 50 m; validar em testes.                          |
| Raio de pré-busca                   | 150 m            | Margem técnica para consultar encontros antes de entrarem na área visível.               |
| Histerese de saída                  | 55 m             | Evita piscar quando o GPS oscila na borda de 50 m. É uma decisão nossa.                  |
| Atualização mínima por deslocamento | 15 m             | Evita pedir nova consulta a cada pequena oscilação de GPS.                               |
| Duração inicial de um encontro      | 30 min           | Valor de protótipo configurável; não representa uma regra universal atual do Pokémon GO. |
| Estado dos encontros                | Compartilhado    | Todos os jogadores consultam o mesmo estado global do encontro.                          |

Os raios de exibição, pré-busca e histerese devem permanecer separados. **Pré-busca não significa que o jogador já pode interagir** com o Digimon.

O cliente também não deve presumir que `watchPosition` entrega posições exatamente a cada N segundos: a frequência depende do dispositivo, navegador, permissões e condições de GPS. Filtrar atualizações por deslocamento e tempo é uma responsabilidade da aplicação.

## 9. Decisões para a próxima etapa

Antes de implementar aparições:

1. Manter a base cartográfica e o GPS independentes da camada de Digimon.
2. Definir uma estratégia de indexação espacial (S2 é a referência preferencial).
3. Definir como os pontos de spawn serão criados e persistidos.
4. Definir uma agenda global de encontros, com hora de início e expiração.
5. Definir como habitats derivados de geografia influenciam os pools de Digimon.
6. Só então conectar a consulta de proximidade e a renderização dos sprites.

### Fora do escopo desta etapa

- Captura de Digimon.
- PokéStops/Ginásios equivalentes.
- Radar/Nearby.
- Itens, inventário, progressão e batalhas.
- Backend de produção e sincronização multiplayer.

## 10. Fontes e qualidade da evidência

### Fontes oficiais da Niantic

- [Map View — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/84-map-view/?l=en&p=web) — diferencia o círculo de aparição de Pokémon e o círculo de interação com PokéStops/Ginásios.
- [O que ficamos sabendo — atualização da força-tarefa](https://pokemongo.com/pt-BR/news/sep-taskforce-update) — confirma 80 m como raio-base de interação com PokéStops e Ginásios.
- [How do I find specific Pokémon?](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS) — biomas, clima, temporadas e Nearby.
- [Finding & Catching Wild Pokémon](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/102-finding-catching-wild-pokemon/?hl=en+i&p=web) — aparição no mapa e influência do ambiente.

### Pesquisa comunitária / observação técnica

- [Researching Pokémon GO Spawn Mechanics — Pokémon GO Hub](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/) — horários, janelas de visibilidade e observações sobre pontos de spawn (pesquisa de 2020).
- [How Pokémon GO Spawn Points Work — Pokémon GO Hub](https://pokemongohub.net/post/guide/pokemon-go-spawn-points-guide/) — modelo histórico de pontos de spawn.
- [Michael Steranka on Pokémon Spawn Radius — Pokémon GO Hub](https://pokemongohub.net/post/interview/michael-steranka-from-niantic-talks-about-pokemon-spawn-radius-and-other-issues/) — contexto dos 70 m em entrevista de 2023.
- [A Comprehensive Guide to S2 Cells and Pokémon GO — Pokémon GO Hub](https://pokemongohub.net/post/featured/comprehensive-guide-to-s2--cells-pokemon-go/) — usos comunitariamente observados das células S2.
- [S2 cells and Pokémon GO — Pokémon GO Hub](https://pokemongohub.net/post/wiki/s2-cells-pokemon-go/) — níveis S2 e granularidade.
- [Referência ilustrada de células e alcances — みんポケ](https://9db.jp/pokego/data/3362) — valores de 50 m e 630 m.

## 11. Protótipo front-end atual

A primeira simulação de encontros foi adicionada ao Digimongo para validar a apresentação espacial sem backend:

- Ao receber a primeira posição válida do GPS, o cliente gera oito tokens de teste em uma área circular de até 50 m ao redor do jogador.
- A distribuição radial usa `distância = sqrt(random) × 50 m` e um ângulo uniforme de 0° a 360°, preenchendo o disco de 50 m sem gerar pontos em uma área quadrada.
- As coordenadas são calculadas geodesicamente e permanecem fixas durante a sessão.
- O círculo visual de alcance é uma área azul translúcida preenchida, sem borda, halo ou camada de linha. Expande de 0 a 50 m em aproximadamente 1,2 s no movimento normal, pulsa brevemente no limite, faz fade out e reinicia a expansão; seu centro acompanha a posição atual do jogador. Tokens só são renderizados enquanto estiverem dentro do mesmo raio de 50 m da posição atual.
- O zoom inicial permanece em 17. Scroll e pinch alteram o zoom; arrasto horizontal altera a rotação. Pan livre e atalhos de teclado permanecem desativados. A câmera acompanha atualizações do GPS.
- Cada token também recebe level e três IVs ao ser criado; esses valores permanecem estáveis enquanto o token existir na sessão do mapa e são copiados para a coleção quando capturados. O CP é sempre derivado dos atributos-base da espécie, level e IVs quando exibido, nunca armazenado. Ainda não há persistência de tokens após recarregar a página, backend, cronograma de spawn ou compartilhamento entre jogadores.
- Recarregar a página cria outro conjunto aleatório. Os tokens ainda são centrados na primeira posição GPS da sessão; não há geração de novos pontos conforme o jogador explora outras regiões.

Esse protótipo valida círculo, coordenadas, densidade visual e acompanhamento da câmera. A próxima evolução deve substituir a geração por sessão por pontos de spawn persistentes e indexados geograficamente, conforme a arquitetura proposta neste documento.


### 11.1 Perspectiva da câmera inspirada no Pokémon GO

A câmera do mapa usa perspectiva inclinada para aproximar a leitura espacial do
Pokémon GO, sem alterar o sistema de coordenadas ou as regras de alcance:

- Inclinação inicial de 55°, limitada a 60°.
- Orientação fixa para o norte (bearing 0°), evitando rotação automática que
  prejudique a orientação geográfica.
- O centro visual da câmera recebe um deslocamento vertical de 24% da altura do
  mapa. Assim, o jogador aparece abaixo do centro da tela e há mais área visível
  à frente.
- A câmera mantém o zoom de gameplay e acompanha a posição do jogador.
- Edifícios usam extrusão 3D a partir das propriedades de altura do OpenFreeMap,
  com altura mínima de fallback para construções sem metadados.
- O deslocamento da câmera é recalculado quando o contêiner muda de tamanho.

A extrusão depende de os tiles do OpenFreeMap fornecerem a camada vetorial
`building` e seus atributos de altura. Áreas sem esses dados continuam sendo
exibidas como polígonos planos. O estilo e a paleta digital existentes permanecem
preservados.

**Regra de leitura:** informações oficiais descrevem o comportamento documentado pela Niantic. Valores de S2, pontos de spawn, intervalos e distâncias não publicados oficialmente são referências comunitárias sujeitas a mudanças. Nenhum parâmetro comunitário deve ser tratado como contrato permanente do Pokémon GO.
