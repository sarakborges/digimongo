# Referência de mapa e spawns do Pokémon GO

**Data da pesquisa:** 2026-12-03

## Objetivo

Registrar referências públicas do Pokémon GO para orientar a evolução
geográfica do Digimongo. Os dados abaixo distinguem documentação oficial de
observações comunitárias.

## Mapa e alcance

O mapa do Pokémon GO apresenta separadamente:

- A posição do jogador e o ambiente geográfico.
- O círculo de aparição de Pokémon selvagens.
- O círculo de interação com PokéStops e Ginásios.

A Niantic documenta 80 m como distância-base de interação com PokéStops e
Ginásios. O raio de aparição de Pokémon não é publicado oficialmente. A
comunidade usa 50 m como referência associada às células S2 de nível 20.
Uma entrevista de 2023 menciona um círculo de 70 m em contexto de um bug de
desaparecimento; esse valor não deve ser tratado como regra universal atual.

Fontes:

- [Map View — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/84-map-view/?l=en&p=web)
- [Atualização oficial sobre os 80 m](https://pokemongo.com/pt-BR/news/sep-taskforce-update)
- [Entrevista com Michael Steranka (2023)](https://pokemongohub.net/post/interview/michael-steranka-from-niantic-talks-about-pokemon-spawn-radius-and-other-issues/)
- [Referência comunitária de distâncias](https://9db.jp/pokego/data/3362)

## Pontos de spawn

Pesquisas comunitárias descrevem pontos de spawn como localizações
geográficas persistentes. Os encontros são controlados pelo servidor, possuem
janelas de aparição e podem ser compartilhados entre jogadores que visitam a
mesma região.

Esses detalhes são observações comunitárias e históricas, não uma
especificação pública da Niantic. Eventos, temporadas e alterações no servidor
podem mudar o comportamento.

Fontes:

- [Researching Pokémon GO Spawn Mechanics](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/)
- [How Pokémon GO Spawn Points Work](https://pokemongohub.net/post/guide/pokemon-go-spawn-points-guide/)

## Células geográficas

A comunidade identificou usos de diferentes níveis de células S2:

- **L16:** cobertura de elementos do mapa, como PokéStops e Ginásios.
- **L17:** restrições de distribuição de PokéStops.
- **L20:** localização de pontos de spawn.

Esses usos são referências de engenharia reversa e podem mudar. O nível da
célula define a granularidade espacial; o raio define a área ao redor do
jogador. Uma área circular pode intersectar células cujo centro esteja fora
do círculo.

Fontes:

- [Guia de células S2 e Pokémon GO](https://pokemongohub.net/post/featured/comprehensive-guide-to-s2--cells-pokemon-go/)
- [S2 Cells and Pokémon GO](https://pokemongohub.net/post/wiki/s2-cells-pokemon-go/)

## Biomas, clima e Nearby

A Niantic informa que o ambiente influencia as espécies encontradas. Florestas
tendem a apresentar Pokémon de grama e inseto; ambientes aquáticos, Pokémon de
água; e montanhas, Pokémon terrestres. O clima, temporadas e eventos também
alteram os encontros.

O menu Nearby é uma interface de descoberta separada da renderização de todos
os encontros no mapa. Ele pode inspirar um radar futuro, mas não é necessário
para a primeira versão de spawns.

Fonte:

- [How do I find specific Pokémon?](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS)

## Arquitetura recomendada para o Digimongo

Separar três responsabilidades:

- **Mundo:** base cartográfica, habitats e pontos de spawn persistentes.
- **Jogador:** posição GPS, filtragem de ruído e consulta de encontros próximos.
- **Encontro:** espécie, coordenadas, início, expiração e disponibilidade.

Um modelo conceitual pode conter:

- `SpawnPoint`: localização, habitat, perfil de spawn e estado habilitado.
- `SpawnInstance`: ponto associado, espécie, início, expiração e estado.
- `SpawnProfile`: pool de espécies, probabilidades e regras ambientais.

O servidor deve manter ou calcular os encontros ativos. O cliente consulta
somente a região relevante, calcula a distância geodésica e renderiza os
encontros dentro do alcance. A posição de cada encontro deve ser fixa e
compartilhada, não gerada novamente a cada atualização do GPS.

S2 é uma opção para indexação espacial. A implementação deve encapsular a
biblioteca atrás de uma interface para permitir trocar a estratégia sem
reescrever as regras de spawn.

## Parâmetros iniciais de protótipo

Estes valores são decisões de produto para testes, não parâmetros confirmados
do Pokémon GO:

- Alcance de exibição e seleção: 50 m.
- Raio de pré-busca: 150 m.
- Histerese de saída: 55 m.
- Deslocamento mínimo para nova consulta: 15 m.
- Duração inicial de encontro: 30 minutos.
- Estado de encontro: compartilhado entre jogadores.

Pré-busca não significa que o jogador já pode interagir com o Digimon. A
frequência de `watchPosition` depende do dispositivo, navegador, permissões e
condições de GPS; a aplicação deve filtrar atualizações por deslocamento e
tempo.

## Protótipo histórico do Digimongo (substituído)

O primeiro protótipo gerava oito tokens de teste no cliente, distribuídos em um
raio de 50 m a partir da primeira posição GPS. Level e IVs eram mantidos durante
a sessão, mas não existiam persistência, agenda global ou sincronização entre
jogadores.

**Esse fluxo não é a implementação atual.** Foi substituído pelo sistema
autoritativo descrito em [Sistema de spawn](../gameplay/spawn-system.md): os
pontos e as instâncias de spawn são persistidos no backend, e o cliente consulta
e apresenta os encontros retornados pelo servidor. O raio de 50 m deste
protótipo não deve ser usado como regra atual de alcance.

## Perspectiva e controles da câmera

A câmera usa perspectiva inclinada para aproximar a leitura espacial do
Pokémon GO, sem alterar coordenadas ou regras de alcance. Os limites de zoom
15–19 são parâmetros de produto do Digimongo, não valores publicados pela Niantic:

- Inclinação inicial de 55°, limitada a 60°.
- Orientação inicial para o norte.
- Jogador posicionado abaixo do centro visual, com deslocamento vertical de
  24% da altura do mapa.
- Edifícios exibidos em 2D, sem extrusão, para evitar poluição visual; as
  pegadas usam a paleta digital existente.
- Zoom por scroll do mouse e pinch com dois dedos, limitado entre os níveis 15 e 19; o nível inicial é 17.
- Rotação por arrasto horizontal com o botão esquerdo do mouse ou um dedo.
- O joystick converte a direção da tela para a direção geográfica usando o bearing atual do mapa, mantendo o movimento alinhado à orientação visível.
- Arrasto vertical não gira o mapa. Pan livre e atalhos de teclado permanecem
  desativados.

As pegadas dos edifícios permanecem planas; atributos de altura dos tiles não
são usados para criar volume. A paleta digital existente é preservada.

## Estado atual e limites da pesquisa

O protótipo local descrito acima foi substituído por um sistema de spawn
autoritativo no backend:

- Spawn points, áreas, perfis, pools, modificadores e instâncias pertencem ao
  modelo persistido no PostgreSQL.
- O backend gera e agenda encontros estáveis, incluindo espécie, localização,
  expiração e dados individuais de gameplay.
- O cliente consulta as instâncias ativas da região e apresenta os resultados;
  não cria tokens naturais a partir do GPS nem sorteia novamente level, IVs ou
  ataques a cada render.
- A captura valida no servidor a instância apresentada ao jogador e persiste a
  aquisição e as recompensas.

A especificação funcional atual está em
[docs/gameplay/spawn-system.md](../gameplay/spawn-system.md). Esta pesquisa
continua servindo como referência de comportamento observado no Pokémon GO;
valores comunitários e observações de terceiros não substituem os contratos
implementados no Digimongo.

Alguns contextos previstos, como clima, horário, temporada e eventos, ainda
dependem de provedores próprios para alimentar os modificadores do backend.
Não presumir que a mera existência da estrutura de modificadores significa que
todos esses dados já são obtidos automaticamente.
