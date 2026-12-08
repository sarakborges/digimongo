# Dados locais de spawn

Os arquivos deste diretório são a fonte local do mundo de spawns. O Vite os publica como recursos estáticos e o jogo os carrega em runtime; não há consulta ao OpenStreetMap ou a um backend durante a partida.

## Região inicial: Porto Alegre

- Limite: município de Porto Alegre, Rio Grande do Sul, Brasil.
- OpenStreetMap relation: `relation/242397`.
- Fonte: OpenStreetMap contributors.
- Licença: Open Database License (ODbL).
- Atribuição: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright.

O importador cria pontos próprios ao longo de vias e caminhos mapeados no OSM. Não copia POIs, lojas, restaurantes, paradas de transporte ou outros estabelecimentos para criar spawn points.

## Gerar/atualizar os dados

Requer somente Node.js 20 ou superior e conexão com a internet durante a importação. Não requer Anaconda, Python, Osmium ou pacotes npm adicionais.

```bash
# Importa todas as áreas de Porto Alegre e atualiza os GeoJSON
npm run import:spawns

# Processa um lote menor; execute novamente para continuar
npm run import:spawns -- --max-tiles 3

# Apaga o cache local e refaz a importação
npm run import:spawns -- --refresh
```

O progresso e os tiles baixados ficam em `.cache/spawns-import/porto-alegre/`, que é ignorado pelo Git. O importador salva cada tile após o download. Se a execução for interrompida, o comando seguinte continua pelos tiles pendentes.

## Distribuição dos pontos

O script consulta o limite municipal e divide a área em tiles. Amostra vias e caminhos com espaçamentos-base diferentes por classe OSM: aproximadamente 55–70 m em caminhos e áreas pedonais, 85–150 m em vias locais e 180–300 m em vias de maior hierarquia. O espaçamento é ajustado segundo o habitat encontrado. Uma deduplicação final mantém pelo menos 35 m entre pontos próximos.

IDs são derivados do ID OSM da via e da distância ao longo dela. O offset do ciclo é derivado por hash desses dados, tornando a localização e a agenda reproduzíveis para o mesmo snapshot OSM.

Polígonos ambientais são exportados para `habitats.geojson`; água é excluída da amostragem. A primeira versão usa ways fechadas para esses polígonos, portanto relações OSM complexas ainda podem precisar de tratamento futuro.

## Arquivos

- `manifest.json`: versão do schema/dataset e nomes dos arquivos.
- `spawn-points.geojson`: pontos naturais e suas configurações de ciclo.
- `habitats.geojson`: geometrias de habitat.
- `nests.geojson`: polígonos elegíveis de parques, jardins, reservas naturais e áreas recreativas.
- `profiles.json`: intervalos e duração dos encontros.
- `pools.json`: espécies elegíveis e pesos relativos.
- `modifiers.json`: modificadores contextuais.
- `nest-pools.json`: espécies e pesos usados nas migrações de nests.

O perfil inicial usa ciclos de 30 minutos e uma janela de disponibilidade de 30 minutos. Cada spawn point gera um novo encontro assim que o anterior expira; a duração individual não foi aumentada. Os pools `wild-common` e `nest-common` contêm as 21 espécies In-Training e seguem as mesmas faixas de pesos relativos definidas em `docs/gameplay/digimon-catalog.md`. O pool natural e o pool de migração são versionados independentemente. Os parâmetros de combate são decisões de balanceamento do Digimon GO, não regras internas do Pokémon GO.

O importador gera nests a partir de polígonos OSM com `leisure=park`, `leisure=garden`, `leisure=nature_reserve` ou `leisure=recreation_ground`. Cada polígono usa o pool `nest-common`. A espécie residente migra em períodos globais de 14 dias, com início às quintas-feiras às 00:00 UTC. A escolha depende do ID do nest, início do período e versão do pool.

Dentro de um nest, a espécie residente recebe 25% de chance de seleção. Os 75% restantes usam o pool natural, sem duplicar a residente. Se ainda não houver outra espécie no pool natural, a residente é usada em 100% dos encontros para não reduzir a frequência de spawn. A migração não altera encontros cujo ciclo já começou.

Esses parâmetros são decisões de gameplay do Digimon GO; não são contratos oficiais do Pokémon GO.
