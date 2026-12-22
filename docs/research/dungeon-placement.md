# Distribuição de dungeons no Digimon GO

A mecânica de distribuição é inspirada na distribuição de ginásios do Pokémon GO. Neste projeto, as estruturas geradas são chamadas de **dungeons**; os termos “ginásio” e “Gym” nas seções de pesquisa identificam exclusivamente a mecânica do jogo de referência.

**Data da pesquisa:** 2026-12-06  
**Status:** distribuição geográfica e renderização dos ginásios implementadas; a tela e o gameplay próprios de ginásio ainda não foram implementados.

## Objetivo

Identificar como o Pokémon GO transforma Access Points em ginásios e definir uma referência técnica para criar o equivalente no Digimon GO, aproveitando a base de Access Points já importada para o projeto.

## Resumo da descoberta

O Pokémon GO não distribui ginásios por uma distância fixa entre eles e não posiciona o ginásio no centro de uma região. A comunidade identificou uma distribuição em duas escalas de células geográficas S2:

1. **S2 nível 17:** determina quais Access Points podem aparecer no jogo. No máximo um PokéStop ou ginásio fica ativo em cada célula L17.
2. **S2 nível 14:** controla quantos dos pontos ativos daquela região são convertidos em ginásios. Cada célula L14 contém exatamente 64 células L17.

A conversão usa os seguintes limites observados:

| Access Points ativos distintos na célula L14 | Ginásios na célula |
| -------------------------------------------: | -----------------: |
|                                          0–1 |                  0 |
|                                          2–5 |                  1 |
|                                         6–19 |                  2 |
|                                   20 ou mais |  3 (limite máximo) |

Os limites são cumulativos: o segundo ginásio aparece ao alcançar 6 Access Points ativos; o terceiro, ao alcançar 20. O ginásio ocupa a localização de um Access Point existente. A célula L14 define a cota, não a coordenada final do ginásio.

Essas regras são resultados de observação e engenharia reversa da comunidade. A Scopely não publica S2 como especificação oficial do Pokémon GO e não confirma publicamente todos os detalhes. Devem ser tratadas como referência prática, não como contrato oficial imutável.

## Como a localização é escolhida

### Elegibilidade do ponto

Um Wayspot aprovado não necessariamente aparece no Pokémon GO. A camada do jogo seleciona, no máximo, um ponto ativo por célula L17. Outros Wayspots que ocupem a mesma célula podem continuar no banco de dados, mas ficam ocultos no Pokémon GO.

Para a contagem de ginásios, portanto, importa a quantidade de localizações ativas em células L17 distintas dentro da célula L14 — não a quantidade bruta de objetos cadastrados na base de origem.

### Conversão em ginásio

Quando uma célula L14 alcança um dos limites (2, 6 ou 20 Access Points ativos), um dos Access Points existentes nela é promovido a ginásio. Não é criado um ponto artificial no centro da célula. O ginásio mantém a localização do Access Point escolhido.

A regra antiga, frequentemente reproduzida em guias, dizia que o Access Point com mais curtidas/votos nas fotos seria promovido. Relatos comunitários de 2026 indicam que esse critério deixou de ser confiável ou pode não ser mais utilizado. Não há uma regra pública atual e comprovada para determinar qual Access Point é escolhido. A escolha deve ser considerada opaca.

A comunidade também relata que ginásios de células L14 vizinhas podem ficar muito próximos quando os Access Points escolhidos estão perto de um vértice compartilhado. Quatro células L14 adjacentes podem, em tese, reunir até 12 ginásios na região de encontro entre elas. Isso reforça que não existe uma regra global simples de distância mínima entre ginásios.

## Referências consultadas

As fontes abaixo são comunitárias. A fonte mais antiga é útil para a descrição técnica dos níveis; as discussões de 2026 atualizam os limites observados e deixam claras as incertezas sobre seleção e reconhecimento oficial.

- [A Comprehensive Guide to S2 Cells and Pokémon GO — Pokémon GO Hub](https://pokemongohub.net/post/article/comprehensive-guide-s2-cells-pokemon-go/) — guia técnico de 27 de fevereiro de 2019 sobre os níveis L17 e L14 e os limites de ginásios.
- [Wayspots, PokéStops and Gyms, and why S2 cells are not squares — Scopely Explore Wayfarer Community](https://community.wayfarer.scopely.com/t/wayspots-pokestops-and-gyms-and-why-s2-cells-are-not-squares/118505) — discussão de 20 de novembro de 2026, com explicação recente da relação entre L17, L14 e as quantidades 2, 6 e 20.
- [Fact & Rule Check: Is My Self-Sourced Wayfarer & S2 Cell Info Accurate & Safe to Share? — Scopely Explore Wayfarer Community](https://community.wayfarer.scopely.com/t/fact-rule-check-is-my-self-sourced-wayfarer-s2-cell-info-accurate-safe-to-share/118725) — discussão de 29 de novembro de 2026; participantes experientes lembram que S2 não é uma especificação oficialmente reconhecida pela Scopely e que curtidas/fotos não são um critério confiável atual.
- [Will this wayspot become a pokestop + will a gym spawn — Scopely Explore Wayfarer Community](https://community.wayfarer.scopely.com/t/will-this-wayspot-become-a-pokestop-will-a-gym-spawn/111041) — discussão de 19 de janeiro de 2026 sobre os marcos de criação dos ginásios, a incerteza da seleção e a proximidade entre ginásios de células vizinhas.

## Aplicação proposta ao Digimon GO

### Base de dados existente

O dataset versionado de Access Points usado como entrada do gerador está em
`public/data/pois.geojson`. Cada feature possui um identificador derivado do
objeto OSM (`node/...`, `way/...` ou `relation/...`), nome, categorias,
coordenadas e URL do objeto de origem; a imagem é opcional.

A importação e atualização da base de Access Points pertencem ao pipeline do
repositório backend. O frontend não possui `scripts/import-pois.mjs`; nesta
branch, o gerador de dungeons apenas lê o snapshot GeoJSON de entrada e grava
`public/data/dungeons.geojson`.

Os Access Points servem como localizações estáveis no mapa e não devem ser
recriados ou reposicionados pelo sistema de dungeons. A geração de dungeons
seleciona pontos já existentes, sem inventar coordenadas novas nem usar spawn
points de Digimon como âncoras.

### Regra equivalente recomendada

A primeira versão deve reproduzir a lógica espacial de forma explícita e determinística:

1. Ler os Access Points importados e obter o identificador S2 L17 de cada coordenada.
2. Tratar cada célula L17 como uma única localização elegível para a contagem. Se houver vários Access Points de origem dentro da mesma L17, escolher um representante segundo uma regra própria e estável do Digimon GO.
3. Agrupar as localizações elegíveis por célula S2 L14.
4. Garantir uma dungeon em cada célula L14 que contenha ao menos um Access Point elegível. A partir de 6 localizações elegíveis, atribuir 2 dungeons; a partir de 20, atribuir 3.
5. Selecionar os dungeons entre os Access Points reais daquela célula L14, preservando exatamente as coordenadas e o identificador do Access Point escolhido.
6. Persistir a atribuição gerada em um dataset versionado, em vez de recalcular a escolha durante o render do mapa.

A seleção do Access Point que recebe o papel de dungeon precisa ser uma regra própria do Digimon GO. Uma opção é usar uma pontuação determinística baseada na qualidade/completude do Access Point, com desempate pelo ID estável. Não usar curtidas de fotos como critério: além de não haver evidência de que esse método ainda funcione no Pokémon GO, o projeto não possui essa informação como parte confiável do dataset.

### Separação de responsabilidades

- **Importador de Access Points:** continua responsável por descobrir e persistir os pontos geográficos do OpenStreetMap.
- **Gerador de dungeons:** calcula células, aplica os limites e escolhe Access Points âncora. Deve produzir dados estáveis e versionados.
- **Mapa:** renderiza o papel de dungeon usando a localização do Access Point associado. Não calcula células ou escolhe candidatos durante o render.
- **Gameplay de dungeon:** batalhas, desafios, recompensas, equipes e cooldowns são assuntos separados. Esta pesquisa define somente a distribuição geográfica.

### Estrutura adotada para o Digimon GO

O Digimon GO adotará a mesma hierarquia geográfica como base para distribuir seus dungeons:

- **S2 L17:** cada célula contribui com no máximo um Access Point elegível para a contagem de dungeons. Quando houver vários Access Points importados na mesma célula, o gerador selecionará um representante estável.
- **S2 L14:** reúne 64 células L17 e define a cobertura e a quantidade de dungeons: toda célula com ao menos um Access Point elegível recebe 1 dungeon; células com 6–19 recebem 2; células com 20 ou mais recebem 3.
- **Localização:** cada dungeon será associado a um Access Point real da própria célula L14. A coordenada da âncora não será substituída pelo centro da célula.
- **Dados:** a importação manterá todos os Access Points em `public/data/pois.geojson`. A seleção de um representante L17 será aplicada à distribuição de dungeons; não apagará registros do dataset original nem mudará, por si só, a exibição dos demais Access Points no mapa.
- **Persistência:** o resultado da distribuição será gerado de forma determinística e salvo em um dataset próprio e versionado. O mapa apenas consumirá esse resultado.

Essa decisão adota a estrutura espacial S2 com cobertura mínima por célula L14: uma dungeon quando houver de 1 a 5 Access Points elegíveis, duas de 6 a 19 e três a partir de 20. É uma regra própria do Digimon GO, diferente do limite observado no Pokémon GO, que pode deixar células com um único ponto sem ginásio. A célula L14 tem área média próxima de 0,32 km², equivalente a um lado médio da ordem de 560 m; a forma e o tamanho variam geograficamente, portanto isso define uma malha de cobertura, não um raio exato. Células sem Access Point elegível não recebem coordenadas artificiais. A regra não define ainda o nome de gameplay dos dungeons nem suas mecânicas.

### Critério determinístico de seleção

O gerador usa um hash FNV-1a de 32 bits para ordenar candidatos dentro de cada célula:

- Para cada L17, o hash é calculado a partir do token da célula e do ID estável do Access Point. O menor resultado escolhe o representante daquela célula.
- Para cada L14, o gerador preserva os Access Points que já eram âncoras e continuam válidos no dataset atual. Se a célula ainda não atingir a cota, preenche as vagas com representantes L17 restantes, ordenados por hash estável. A cota é 1 dungeon por célula ocupada, 2 a partir de 6 Access Points elegíveis e 3 a partir de 20.
- Colisões de hash são resolvidas pelo ID do Access Point em ordem lexical.

A seleção não favorece categorias, imagens ou nomes. O dataset atual não oferece um indicador confiável de relevância do lugar; um hash estável evita privilegiar IDs OSM, categorias específicas ou a ordem dos registros. Alterar a estratégia exige incrementar a versão da distribuição.

### Snapshot atual de Porto Alegre

Na geração atualizada em 22 de dezembro de 2026, o arquivo de Access Points versionado continha 5.728 Access Points válidos. A distribuição produziu:

| Métrica                                 | Resultado |
| --------------------------------------- | --------: |
| Access Points de entrada                |     5.728 |
| Células L17 elegíveis                   |     3.772 |
| Células L14 com Access Points elegíveis |       770 |
| Células L14 com dungeons                |       770 |
| Dungeons geradas                        |     1.012 |

Faixas das células L14:

| Access Points elegíveis | Células | Dungeons por célula |
| ----------------------: | ------: | ------------------: |
|                       1 |     259 |                   1 |
|                     2–5 |     294 |                   1 |
|                    6–19 |     192 |                   2 |
|                     20+ |      25 |                   3 |

**Limitação da origem:** os metadados do arquivo `pois.geojson` registram que a
consulta da categoria `amenity` atingiu o limite de 2.000 resultados do provedor
e ficou incompleta. As 1.012 dungeons são, portanto, um resultado provisório do
snapshot atual, não a quantidade final de Porto Alegre.

Esses números descrevem somente o dataset atualmente versionado para Porto Alegre. As 770 células L14 com Access Points elegíveis agora possuem pelo menos uma dungeon. Foram preservadas 753 âncoras anteriores que continuam válidas e adicionadas 259 dungeons às células que estavam sem nenhuma. A quantidade pode mudar quando novos Access Points forem importados ou quando a cobertura do catálogo for corrigida. Após completar ou atualizar a importação, execute `npm run generate:dungeons` novamente.

### Biblioteca S2

O gerador utiliza `nodes2ts` 4.0.2, uma implementação TypeScript de S2 sem dependências de runtime e compatível com Node.js 20 ou superior. O cálculo de células está encapsulado em `scripts/lib/get-s2-cell-tokens.mjs`; os limites e a seleção estão em `scripts/lib/select-dungeon-pois.mjs`. <https://github.com/vekexasia/nodes2-ts>

### Comandos e dados produzidos

- `npm run generate:dungeons`: lê `public/data/pois.geojson` e gera `public/data/dungeons.geojson`.
- Não há script `test:dungeons` configurado no `package.json` do frontend; a seleção ainda não possui uma suíte automatizada própria.
- `--input` e `--output`: permitem informar caminhos alternativos para entrada e saída.

O GeoJSON de dungeons contém somente os Access Points selecionados, mantendo o ID de origem em `poiId`, o ID de célula em `poiCellId` e `dungeonCellId`, e a versão do algoritmo. As coordenadas vêm de `originalCoordinates` quando disponível; caso contrário, usam as coordenadas do ponto GeoJSON. O arquivo registra a contagem de entrada, Access Points válidos, células elegíveis e dungeons por faixa de densidade. Reimportar Access Points não executa o gerador automaticamente: gere novamente o dataset depois de concluir a importação.

## Direção definida

A distribuição espacial está implementada como geração offline e determinística: S2 L17 para limitar a um representante por célula, S2 L14 para agrupar e garantir ao menos uma dungeon em toda célula ocupada, com reforços nos limites de 6 e 20 Access Points elegíveis. A geração preserva âncoras existentes ainda válidas e preenche células descobertas sem deslocar os pontos existentes. Todas as dungeons usam coordenadas reais de Access Points; o dataset de Access Points permanece completo e independente.

## Renderização e interação no mapa

O mapa carrega todos os dungeons de `/data/dungeons.geojson` em uma fonte separada. A regra de alcance dos Access Points **não** se aplica aos dungeons:

- Todos os dungeons do dataset permanecem visíveis no mapa, independentemente da distância até o jogador.
- O alcance atual de 80 m (`SPAWN_RADIUS_METERS`) continua limitando somente a exibição e a interação dos Access Points.
- Os marcadores e o brilho dos dungeons usam a cor cyan fixa (`--palette-cyan`), distinta da paleta de disponibilidade dos Access Points.
- Clicar em um dungeon resolve seu `poiId` para o Access Point original e abre a mesma janela de Access Point já existente. Esta é uma reutilização temporária da interface: uma tela e interações próprias de dungeon serão implementadas posteriormente.
- Quando um dungeon e seu Access Point de origem ocupam a mesma coordenada, o clique no marcador do dungeon tem prioridade para evitar disparar as duas interações.

O mapa consome a distribuição pronta; não recalcula células S2 durante a renderização. Tela própria, batalhas, controle, equipes e recompensas de dungeon permanecem fora do escopo.
