# Distribuição de dungeons no Digimon GO

**Data da geração:** 22 de dezembro de 2026  
**Versão da distribuição:** 3

## Regra de cobertura

A distribuição usa os Access Points reais de `public/data/pois.geojson` como candidatos e como pontos que precisam receber cobertura. O gerador seleciona âncoras de dungeon de modo determinístico para que **cada Access Point válido do snapshot fique a no máximo 200 m de pelo menos uma dungeon**.

A seleção usa uma estratégia gulosa de cobertura máxima: em cada etapa, escolhe o Access Point que cobre a maior quantidade de pontos ainda não cobertos dentro do raio de 200 m. Empates são resolvidos por um hash FNV-1a estável do ID do Access Point. A seleção depende somente do snapshot de Access Points; dungeons geradas em execuções anteriores não influenciam a escolha. Assim, o mesmo arquivo de entrada sempre produz os mesmos IDs e coordenadas.

As dungeons sempre usam coordenadas exatas de Access Points existentes. O algoritmo não cria coordenadas no centro de células, não desloca pontos e não inventa localizações em áreas sem Access Points. A regra garante cobertura dos pontos importados; não garante cobertura de terrenos ou ruas onde não exista nenhum Access Point elegível.

A grade espacial interna é apenas uma otimização para localizar candidatos próximos. Ela não define regiões de distribuição nem substitui o limite geodésico de 200 m.

## Snapshot de Porto Alegre

| Métrica | Resultado |
| --- | ---: |
| Access Points válidos | 5.728 |
| Dungeons selecionadas | 1.178 |
| Access Points cobertos | 5.728 |
| Access Points sem cobertura | 0 |
| Maior distância atribuída entre um Access Point e sua dungeon | 199,98 m |

A distância atribuída é medida entre cada Access Point e a dungeon que primeiro o cobriu durante a seleção. Portanto, o valor máximo demonstra que todos os pontos do snapshot estão dentro do limite de 200 m; não representa necessariamente a distância até a dungeon mais próxima.

**Limitação da origem:** o arquivo `pois.geojson` registra que a consulta da categoria `amenity` atingiu o limite de 2.000 resultados do provedor e ficou incompleta. A cobertura de 200 m é válida para os 5.728 Access Points presentes neste snapshot, mas a distribuição deve ser regenerada quando a importação for atualizada.

## Geração e consumo

- `npm run generate:dungeons` lê `public/data/pois.geojson` e gera `public/data/dungeons.geojson`.
- O posicionamento depende somente dos Access Points válidos e da regra determinística de 200 m; não depende do GeoJSON anterior de dungeons.
- Reexecutar a geração com o mesmo snapshot mantém os mesmos IDs e coordenadas. Apenas o campo `generatedAt` muda.
- O mapa consome o GeoJSON pronto; não calcula distâncias nem seleciona dungeons durante a renderização.
- O raio de 200 m é uma regra de distribuição offline, não o raio de interação do jogador.

O dataset mantém o ID de origem em `poiId`, nome e categoria do Access Point e a versão do algoritmo. As dungeons são pontos reais do OpenStreetMap, respeitando a licença e a atribuição do dataset de origem.
