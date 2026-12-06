# Referência de mapa e spawns do Pokémon GO

**Última revisão:** 2026-12-06

## Objetivo e nível de evidência

Esta pesquisa orienta a evolução do sistema de spawn do Digimon GO. Ela separa:

- **Documentação oficial:** comportamento ou regra descrita pela Niantic.
- **Pesquisa comunitária:** análise de observações, dados capturados ou engenharia reversa do jogo.
- **Decisão Digimon GO:** regra de produto proposta para nosso jogo; não deve ser apresentada como regra interna do Pokémon GO.

A Niantic não publica a especificação completa de distribuição e geração dos Pokémon selvagens. Frequências, células, pools e modificadores descritos por comunidades podem mudar e não devem ser tratados como contratos permanentes.

## 1. Mapa e alcance

O mapa do Pokémon GO apresenta separadamente:

- A posição do jogador e o ambiente geográfico.
- O círculo de aparição de Pokémon selvagens.
- O círculo de interação com PokéStops e Ginásios.

A Niantic documenta 80 m como distância-base de interação com PokéStops e Ginásios. O raio de aparição de Pokémon não é publicado oficialmente. A comunidade usa 50 m como referência associada às células S2 de nível 20. Uma entrevista de 2023 menciona um círculo de 70 m em contexto de um bug de desaparecimento; esse valor não deve ser tratado como regra universal atual.

O alcance de interação não determina onde os spawn points existem, nem a distância entre eles. É somente uma regra para saber o que o jogador consegue visualizar ou alcançar a partir de sua posição.

Fontes:

- [Map View — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/84-map-view/?l=en&p=web)
- [Atualização oficial sobre os 80 m](https://pokemongo.com/pt-BR/news/sep-taskforce-update)
- [Entrevista com Michael Steranka (2023)](https://pokemongohub.net/post/interview/michael-steranka-from-niantic-talks-about-pokemon-spawn-radius-and-other-issues/)
- [Referência comunitária de distâncias](https://9db.jp/pokego/data/3362)

## 2. Spawn points

Spawn points são localizações geográficas persistentes que funcionam como origens para encontros selvagens. A comunidade descreve esses pontos como coordenadas fixas e controladas pelo servidor, independentes da posição de quem está jogando.

Pesquisas históricas observaram pontos que geravam um Pokémon por hora em um minuto específico de cada hora. Estudos posteriores também analisaram dados como `time_till_hidden_ms`, que representam o tempo até um encontro deixar de ficar visível. Esses resultados ajudam a entender o modelo, mas não garantem que todos os pontos usem atualmente uma única cadência ou duração.

Distinções importantes:

- **Spawn point:** a localização persistente que pode gerar encontros.
- **Spawn instance:** o Pokémon efetivamente gerado em um ciclo, com espécie e janela de disponibilidade.
- **Spawn radius:** alcance de visualização/interação relativo ao jogador.
- **Spawn density:** quantidade de spawn points distribuídos em determinada área.

Um jogador se deslocar para outra rua deve alterar quais instâncias estão próximas, não criar novos spawn points naquele local.

### 2.1 Distribuição geográfica

A pesquisa comunitária atribui influência a dados geográficos do OpenStreetMap (OSM), incluindo a distribuição e caracterização dos spawn points e dos biomas. Alguns estudos históricos também mencionam dados de portais e hotspots de Ingress como parte do histórico de criação dos pontos.

A fórmula exata da Niantic para distribuir pontos não é pública. OSM não deve ser interpretado como um arquivo que contém diretamente todas as coordenadas de spawn do Pokémon GO. Os dados geográficos ajudam a caracterizar o mundo e podem influenciar a distribuição, mas não revelam sozinhos o cadastro interno da Niantic.

Fontes:

- [Researching Pokémon GO Spawn Mechanics — Pokémon GO Hub](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/)
- [How Pokémon GO Spawn Points Work — Pokémon GO Hub](https://pokemongohub.net/post/guide/pokemon-go-spawn-points-guide/)
- [A Study on Spawn Mechanics — Biomes, Pots and More — Pokebattler](https://www.pokebattler.com/articles/2017/04/21/a-study-on-spawn-mechanics-biomes-pots-and-more/)

## 3. Ciclo e duração dos encontros

O servidor controla quando os encontros são gerados e por quanto tempo ficam visíveis. Pesquisas históricas identificaram horários associados a cada ponto e tempos de ocultação, em vez de uma geração aleatória causada pela chegada do jogador.

Não há uma especificação oficial atual para adotar uma única cadência ou duração em um jogo de terceiros. Valores antigos de estudos comunitários devem ser lidos como observações de determinadas versões e condições.

Para o Digimon GO, a decisão arquitetural é separar:

1. **Agenda do ponto:** determina quando o spawn point pode gerar uma nova instância.
2. **Janela da instância:** determina até quando o encontro fica disponível.
3. **Estado do jogador:** determina se aquele jogador já capturou, descartou ou está interagindo com o encontro.

A movimentação do jogador, re-renderização do mapa ou atualização GPS nunca deve reiniciar a agenda de um ponto.

## 4. Seleção das espécies

O Pokémon GO não escolhe cada espécie diretamente de todo o catálogo. As espécies disponíveis e suas frequências variam com temporadas, eventos e ambiente.

Pesquisas comunitárias históricas descreveram pools ambientais ou "pots" de espécies, com distribuição ponderada. O modelo é útil para raciocinar sobre o comportamento, mas os nomes, pesos e regras internas exatas não são publicados como uma API oficial.

A Niantic informa que o ambiente influencia as espécies encontradas: florestas tendem a apresentar espécies associadas a grama e inseto; ambientes aquáticos, espécies de água; e montanhas, espécies terrestres. Clima, temporadas e eventos também alteram os encontros.

Para o Digimon GO, isso sugere manter separadas:

- **Pool:** espécies elegíveis e seus pesos relativos.
- **Contexto:** habitat, período do dia, clima, temporada e evento.
- **Modificadores:** fatores que ajustam os pesos ou a elegibilidade.
- **Resolver:** seleção ponderada de uma única espécie para uma instância.

Um modificador de espécie não deve criar uma instância por si só. Frequência dos pontos e composição do pool são sistemas distintos.

Fontes:

- [How do I find specific Pokémon? — Pokémon GO Help Center](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS)
- [Researching Pokémon GO Spawn Mechanics — Pokémon GO Hub](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/)

## 5. Biomas, clima, períodos e eventos

### Biomas

A localização geográfica e a classificação ambiental influenciam quais espécies aparecem. Florestas, áreas aquáticas, montanhas e áreas urbanas podem ter composições diferentes. Essas categorias não significam que apenas espécies correspondentes ao ambiente possam aparecer.

### Clima

O clima pode favorecer determinados tipos de Pokémon e afetar suas características. A influência do clima é um modificador de seleção, não uma nova fonte de spawn point.

### Período do dia

O comportamento temporal permite que a disponibilidade relativa de espécies varie conforme o horário. As regras internas exatas são dinâmicas e não devem ser inferidas a partir de poucas observações.

### Temporadas e eventos

Uma mudança de temporada pode alterar o conjunto e a frequência das espécies selvagens sem alterar a posição dos spawn points. Eventos temporários podem adicionar espécies, remover candidatas, aumentar pesos ou estabelecer distribuições especiais.

Para o Digimon GO, esses contextos devem ter intervalos explícitos de início e fim e ser versionados. O encerramento de um evento deve restaurar o pool anterior automaticamente.

## 6. Nests

Nests são áreas geográficas delimitadas — normalmente parques e espaços recreativos — nas quais uma espécie elegível aparece com maior frequência.

O nest é um modificador espacial aplicado aos spawn points dentro do polígono. Não é um spawn point e não cria encontros por si só.

### 6.1 Região e elegibilidade

Pesquisas comunitárias associam os limites dos nests a parques e espaços verdes identificados no OpenStreetMap. Nem toda área verde vira nest: podem existir restrições de tamanho, sobreposição, atividade e presença de pontos de spawn.

Existe também uma lista restrita de espécies capazes de ocupar nests. As referências comunitárias descrevem principalmente espécies em estágio básico/não evoluídas, com exceções e alterações temporárias. Não se deve assumir que todo Pokémon selvagem pode ser espécie dominante de nest.

### 6.2 Modificador de spawn

Uma pesquisa de campo publicada em 2017 e referências comunitárias mais recentes relatam uma chance de 25% por spawn point dentro de um nest de gerar a espécie dominante. Nos demais casos, o ponto segue sua seleção normal.

Esse percentual é uma observação comunitária, não uma regra oficialmente publicada pela Niantic. É útil como referência inicial para o Digimon GO, mas deve ser configurável e validado por testes de balanceamento.

O nest não deve aumentar a quantidade de ciclos ou criar pontos adicionais. Ele altera a seleção da espécie em parte das instâncias geradas pelos pontos já existentes.

### 6.3 Migrações

Comunidades e rastreadores observam migrações regulares aproximadamente a cada 14 dias, geralmente na quinta-feira UTC. Também existem migrações extraordinárias quando espécies entram ou saem do pool elegível, inclusive por alterações relacionadas a eventos e temporadas.

Há divergência entre rastreadores sobre o horário exato da migração regular: fontes atuais indicam 00:00 ou 01:00 UTC. A Niantic não publica um calendário oficial. Portanto, o intervalo de duas semanas é uma referência comunitária forte, mas não se deve fixar um horário exato com base em uma única fonte.

A hipótese comunitária sobre migrações forçadas é que cada nest conserva uma chave/índice de seleção e que mudanças na lista elegível fazem essa chave mapear para outra espécie. Isso pode explicar por que certas mudanças não alteram todos os nests. Não é uma implementação oficialmente confirmada.

Para o Digimon GO, manter como referência:

- Um polígono por nest.
- Uma espécie dominante por nest e por ciclo.
- Pool de elegibilidade próprio para nests.
- Migração regular global e migração extraordinária por alteração de pool.
- Espécie e horário da instância já gerada permanecem estáveis após uma migração, salvo regra explícita de evento.
- Chance de 25% configurável, não embutida no scheduler.

Fontes:

- [Nests in Pogo — Nest Watcher](https://ccev.github.io/nestwatcher/understanding-mechanics/nests-in-pogo.html)
- [Nests in Pokémon GO — Pokémon GO Hub](https://pokemongohub.net/post/wiki/nests/)
- [Pokémon GO Nest Migration Tracker — Pokémon GO Hub](https://pokemongohub.net/post/guide/pokemon-go-nest-migration-tracker/)
- [A Study on Spawn Mechanics — Pokebattler](https://www.pokebattler.com/articles/2017/04/21/a-study-on-spawn-mechanics-biomes-pots-and-more/)
- [Nest migration tracker — Pokémon GO Coordinates](https://pokemongocoordinates.com/nests/)

## 7. Fontes de spawn diferentes

Nem todos os encontros do Pokémon GO são gerados pelo mesmo mecanismo:

- **Natural:** associado a spawn points geográficos.
- **Lure:** associado a um módulo aplicado a um PokéStop.
- **Incense:** associado a um jogador e à sessão de uso do item.
- **Especial:** encontros ligados a tarefas, pesquisas, eventos ou outras regras.

Para o Digimon GO, a primeira implementação deve focar apenas em spawns naturais. Fontes individuais ou ligadas a estruturas devem ser sistemas independentes, mesmo que reutilizem os mesmos pools e regras de seleção.

## 8. Células geográficas

A comunidade identificou usos de diferentes níveis de células S2:

- **L16:** cobertura de elementos do mapa, como PokéStops e Ginásios.
- **L17:** restrições de distribuição de PokéStops.
- **L20:** referência usada em pesquisas relacionadas a pontos de spawn.

Esses usos são referências de engenharia reversa e podem mudar. O nível da célula define granularidade espacial; ele não define o alcance do jogador. Uma área circular pode intersectar células cujo centro esteja fora do círculo.

Para o Digimon GO, S2 é uma opção de indexação, não uma regra de gameplay. A biblioteca e o nível devem permanecer encapsulados atrás de uma interface até que a estratégia seja escolhida.

Fontes:

- [Guia de células S2 e Pokémon GO](https://pokemongohub.net/post/featured/comprehensive-guide-to-s2--cells-pokemon-go/)
- [S2 Cells and Pokémon GO](https://pokemongohub.net/post/wiki/s2-cells-pokemon-go/)

## 9. Nearby

O menu Nearby é uma interface de descoberta separada da renderização de todos os encontros no mapa. Ele pode inspirar um radar futuro, mas não precisa fazer parte da primeira versão de spawns.

## 10. Decisões de arquitetura para o Digimon GO

Separar as seguintes responsabilidades:

- **Mundo:** base geográfica, habitats, spawn points, perfis e nests.
- **Scheduler:** agenda de geração para cada ponto.
- **Spawn resolver:** seleção ponderada de espécies e aplicação de modificadores.
- **Instância:** espécie, coordenadas, geração, expiração e fonte.
- **Jogador:** posição GPS/virtual, filtragem de ruído e consulta de instâncias próximas.
- **Estado individual:** captura ou descarte de um encontro por jogador.

No Digimon GO, a decisão atual é usar arquivos JSON/GeoJSON locais e versionados como fonte de dados do mundo. O cliente carrega os pontos e configurações, calcula deterministicamente as instâncias ativas e consulta somente a região próxima. A disponibilidade individual de captura ou fuga fica no armazenamento local do jogador. Esse modelo não sincroniza o estado entre dispositivos e não oferece proteção contra adulteração pelo cliente; um backend não faz parte desta etapa.

OSM pode contribuir com classificação de habitats, polígonos de parques, vias/caminhos e densidade geográfica, mas não contém uma lista pública de spawn points do Pokémon GO. Para Porto Alegre, o Digimon GO gera seus próprios pontos ao longo de vias e caminhos, com espaçamento variável conforme a classe da via e o habitat. IDs e offsets de ciclo são determinísticos e os resultados ficam em GeoJSON local. Os POIs importados para o mapa permanecem independentes e não são reutilizados como spawn points.

## 11. Parâmetros iniciais do protótipo Digimon GO

Estes valores são decisões de produto para testes, não parâmetros confirmados do Pokémon GO:

- Alcance de exibição e seleção: 50 m.
- Raio de pré-busca: 150 m.
- Histerese de saída: 55 m.
- Deslocamento mínimo para nova consulta: 15 m.
- Duração inicial de encontro: 30 minutos (configuração atual do perfil `wild-default`).
- Instâncias calculadas localmente a partir dos mesmos arquivos e ciclos; disponibilidade individual salva no navegador.

Pré-busca não significa que o jogador já pode interagir com o Digimon. A frequência de `watchPosition` depende do dispositivo, navegador, permissões e condições de GPS; a aplicação deve filtrar atualizações por deslocamento e tempo.

## 12. Implementação atual do Digimon GO

Na branch de desenvolvimento:

- Os arquivos JSON/GeoJSON ficam em `public/data/spawns/` e são carregados pelo cliente por meio do manifesto.
- Spawn points são coordenadas fixas do dataset, independentes da posição do jogador.
- A consulta usa um raio de pré-busca de 150 m e exibe os encontros dentro do alcance de 50 m.
- Perfis definem ciclos de 60 minutos com encontros disponíveis por 30 minutos.
- A seleção da espécie é determinística por ponto, ciclo, versões e contexto.
- Nível, IVs e ataques são individuais por jogador e guardados no `localStorage` até a expiração do encontro.
- Porto Alegre é a primeira região de distribuição. O importador local obtém vias/caminhos e habitats do OSM, gera pontos próprios e não copia POIs.
- A importação requer execução de `npm run import:spawns` em um ambiente Node.js com acesso à internet; o cliente do jogo não consulta serviços externos.

A atualização dos spawns não consulta um backend nem um serviço externo em runtime. O dataset é atualizado por arquivos versionados no repositório.

## 13. Perspectiva e controles da câmera

A câmera usa perspectiva inclinada para aproximar a leitura espacial do Pokémon GO, sem alterar coordenadas ou regras de alcance:

- Inclinação inicial de 55°, limitada a 60°.
- Orientação inicial para o norte.
- Jogador posicionado abaixo do centro visual, com deslocamento vertical de 24% da altura do mapa.
- Edifícios com extrusão 3D baseada nos atributos de altura do OpenFreeMap.
- Zoom por scroll do mouse e pinch com dois dedos.
- Rotação por arrasto horizontal com o botão esquerdo do mouse ou um dedo.
- Arrasto vertical não gira o mapa. Pan livre e atalhos de teclado permanecem desativados.

A extrusão depende da presença da camada vetorial `building` e dos atributos de altura nos tiles. Áreas sem esses dados continuam planas. A paleta digital existente é preservada.

## 14. Limitações e próximos passos

A infraestrutura local e o importador de Porto Alegre estão implementados. O próximo passo operacional é executar `npm run import:spawns`, revisar a densidade gerada e ajustar o balanceamento. Depois, a mesma abordagem pode ser estendida a outras regiões.

Os valores comunitários citados nesta pesquisa são referências sujeitas a mudanças, não contratos permanentes do Pokémon GO. Valores adotados no Digimon GO devem ser identificados como decisões de produto e permanecer configuráveis.
