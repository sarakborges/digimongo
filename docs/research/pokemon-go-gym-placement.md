# Posicionamento de ginásios no Pokémon GO

**Data da pesquisa:** 2026-12-06  
**Status:** pesquisa documentada; nenhuma regra de ginásio foi implementada no Digimon GO.

## Objetivo

Identificar como o Pokémon GO transforma pontos de interesse em ginásios e definir uma referência técnica para criar o equivalente no Digimon GO, aproveitando a base de POIs já importada para o projeto.

## Resumo da descoberta

O Pokémon GO não distribui ginásios por uma distância fixa entre eles e não posiciona o ginásio no centro de uma região. A comunidade identificou uma distribuição em duas escalas de células geográficas S2:

1. **S2 nível 17:** determina quais pontos de interesse podem aparecer no jogo. No máximo um PokéStop ou ginásio fica ativo em cada célula L17.
2. **S2 nível 14:** controla quantos dos pontos ativos daquela região são convertidos em ginásios. Cada célula L14 contém exatamente 64 células L17.

A conversão usa os seguintes limites observados:

| POIs ativos distintos na célula L14 | Ginásios na célula |
| ---: | ---: |
| 0–1 | 0 |
| 2–5 | 1 |
| 6–19 | 2 |
| 20 ou mais | 3 (limite máximo) |

Os limites são cumulativos: o segundo ginásio aparece ao alcançar 6 POIs ativos; o terceiro, ao alcançar 20. O ginásio ocupa a localização de um POI existente. A célula L14 define a cota, não a coordenada final do ginásio.

Essas regras são resultados de observação e engenharia reversa da comunidade. A Scopely não publica S2 como especificação oficial do Pokémon GO e não confirma publicamente todos os detalhes. Devem ser tratadas como referência prática, não como contrato oficial imutável.

## Como a localização é escolhida

### Elegibilidade do ponto

Um Wayspot aprovado não necessariamente aparece no Pokémon GO. A camada do jogo seleciona, no máximo, um ponto ativo por célula L17. Outros Wayspots que ocupem a mesma célula podem continuar no banco de dados, mas ficam ocultos no Pokémon GO.

Para a contagem de ginásios, portanto, importa a quantidade de localizações ativas em células L17 distintas dentro da célula L14 — não a quantidade bruta de objetos cadastrados na base de origem.

### Conversão em ginásio

Quando uma célula L14 alcança um dos limites (2, 6 ou 20 POIs ativos), um dos POIs existentes nela é promovido a ginásio. Não é criado um ponto artificial no centro da célula. O ginásio mantém a localização do POI escolhido.

A regra antiga, frequentemente reproduzida em guias, dizia que o POI com mais curtidas/votos nas fotos seria promovido. Relatos comunitários de 2026 indicam que esse critério deixou de ser confiável ou pode não ser mais utilizado. Não há uma regra pública atual e comprovada para determinar qual POI é escolhido. A escolha deve ser considerada opaca.

A comunidade também relata que ginásios de células L14 vizinhas podem ficar muito próximos quando os POIs escolhidos estão perto de um vértice compartilhado. Quatro células L14 adjacentes podem, em tese, reunir até 12 ginásios na região de encontro entre elas. Isso reforça que não existe uma regra global simples de distância mínima entre ginásios.

## Referências consultadas

As fontes abaixo são comunitárias. A fonte mais antiga é útil para a descrição técnica dos níveis; as discussões de 2026 atualizam os limites observados e deixam claras as incertezas sobre seleção e reconhecimento oficial.

- [A Comprehensive Guide to S2 Cells and Pokémon GO — Pokémon GO Hub](https://pokemongohub.net/post/article/comprehensive-guide-s2-cells-pokemon-go/) — guia técnico de 27 de fevereiro de 2019 sobre os níveis L17 e L14 e os limites de ginásios.
- [Wayspots, PokéStops and Gyms, and why S2 cells are not squares — Scopely Explore Wayfarer Community](https://community.wayfarer.scopely.com/t/wayspots-pokestops-and-gyms-and-why-s2-cells-are-not-squares/118505) — discussão de 20 de novembro de 2026, com explicação recente da relação entre L17, L14 e as quantidades 2, 6 e 20.
- [Fact & Rule Check: Is My Self-Sourced Wayfarer & S2 Cell Info Accurate & Safe to Share? — Scopely Explore Wayfarer Community](https://community.wayfarer.scopely.com/t/fact-rule-check-is-my-self-sourced-wayfarer-s2-cell-info-accurate-safe-to-share/118725) — discussão de 29 de novembro de 2026; participantes experientes lembram que S2 não é uma especificação oficialmente reconhecida pela Scopely e que curtidas/fotos não são um critério confiável atual.
- [Will this wayspot become a pokestop + will a gym spawn — Scopely Explore Wayfarer Community](https://community.wayfarer.scopely.com/t/will-this-wayspot-become-a-pokestop-will-a-gym-spawn/111041) — discussão de 19 de janeiro de 2026 sobre os marcos de criação dos ginásios, a incerteza da seleção e a proximidade entre ginásios de células vizinhas.

## Aplicação proposta ao Digimon GO

### Base de dados existente

O Digimon GO já possui uma base de POIs importada do OpenStreetMap:

- O importador é `scripts/import-pois.mjs`.
- A saída consolidada é `public/data/pois.geojson`.
- O importador percorre regiões do catálogo Geofabrik e grava POIs como features GeoJSON.
- Cada feature possui um identificador derivado do objeto OSM (`node/...`, `way/...` ou `relation/...`), nome, categorias, coordenadas e URL do objeto de origem; imagem é opcional.
- Os POIs já servem como localizações estáveis no mapa e não devem ser recriados ou reposicionados pelo sistema de ginásios.

Os pontos importados são a base de localização. Não é necessário inventar coordenadas novas nem usar spawn points de Digimon como âncoras de ginásio.

### Regra equivalente recomendada

A primeira versão deve reproduzir a lógica espacial de forma explícita e determinística:

1. Ler os POIs importados e obter o identificador S2 L17 de cada coordenada.
2. Tratar cada célula L17 como uma única localização elegível para a contagem. Se houver vários POIs de origem dentro da mesma L17, escolher um representante segundo uma regra própria e estável do Digimon GO.
3. Agrupar as localizações elegíveis por célula S2 L14.
4. Atribuir 1, 2 ou 3 ginásios conforme a célula alcance, respectivamente, 2, 6 ou 20 localizações elegíveis.
5. Selecionar os ginásios entre os POIs reais daquela célula L14, preservando exatamente as coordenadas e o identificador do POI escolhido.
6. Persistir a atribuição gerada em um dataset versionado, em vez de recalcular a escolha durante o render do mapa.

A seleção do POI que recebe o papel de ginásio precisa ser uma regra própria do Digimon GO. Uma opção é usar uma pontuação determinística baseada na qualidade/completude do POI, com desempate pelo ID estável. Não usar curtidas de fotos como critério: além de não haver evidência de que esse método ainda funcione no Pokémon GO, o projeto não possui essa informação como parte confiável do dataset.

### Separação de responsabilidades

- **Importador de POIs:** continua responsável por descobrir e persistir os pontos geográficos do OpenStreetMap.
- **Gerador de ginásios:** calcula células, aplica os limites e escolhe POIs âncora. Deve produzir dados estáveis e versionados.
- **Mapa:** renderiza o papel de ginásio usando a localização do POI associado. Não calcula células ou escolhe candidatos durante o render.
- **Gameplay de ginásio:** batalhas, desafios, recompensas, equipes e cooldowns são assuntos separados. Esta pesquisa define somente a distribuição geográfica.

### Estrutura adotada para o Digimon GO

O Digimon GO adotará a mesma hierarquia geográfica como base para distribuir seus ginásios:

- **S2 L17:** cada célula contribui com no máximo um POI elegível para a contagem de ginásios. Quando houver vários POIs importados na mesma célula, o gerador selecionará um representante estável.
- **S2 L14:** reúne 64 células L17 e define a quantidade máxima de ginásios pela contagem de POIs elegíveis: 0 para 0–1, 1 para 2–5, 2 para 6–19 e 3 a partir de 20.
- **Localização:** cada ginásio será associado a um POI real da própria célula L14. A coordenada da âncora não será substituída pelo centro da célula.
- **Dados:** a importação manterá todos os POIs em `public/data/pois.geojson`. A seleção de um representante L17 será aplicada à distribuição de ginásios; não apagará registros do dataset original nem mudará, por si só, a exibição dos demais POIs no mapa.
- **Persistência:** o resultado da distribuição será gerado de forma determinística e salvo em um dataset próprio e versionado. O mapa apenas consumirá esse resultado.

Essa decisão adota a estrutura espacial S2 e os limites 2/6/20 como regra inicial do Digimon GO. Ela não define ainda o nome de gameplay dos ginásios nem suas mecânicas.

### Decisões técnicas pendentes

- **Critério de escolha:** definir uma prioridade determinística para selecionar o representante de cada L17 e os POIs promovidos a ginásio dentro de uma célula L14. O critério precisa usar somente dados disponíveis localmente e desempatar por um identificador estável.
- **Biblioteca S2:** o projeto não possui atualmente uma dependência S2 declarada no `package.json`. A implementação deve avaliar uma biblioteca mantida e encapsular a consulta em helpers próprios, sem espalhar detalhes da biblioteca pelo mapa e pelo domínio.

## Direção definida

Implementar a distribuição geográfica usando S2 L17 + L14 e os limites 2/6/20. Manter o catálogo completo de POIs como fonte; usar um representante por L17 para a contagem; escolher âncoras reais dentro da célula L14; persistir o resultado em um dataset próprio. A seleção determinística será uma regra do Digimon GO, não uma tentativa de reproduzir heurísticas incertas do Pokémon GO.
