# Dados locais de spawn

Os arquivos deste diretório são a fonte local do mundo de spawns. O Vite os publica como recursos estáticos e o jogo os carrega em runtime; não há consulta a backend ou serviço geográfico para obter os pontos.

## Arquivos

- `manifest.json`: versão do schema/dataset e nomes dos arquivos.
- `spawn-points.geojson`: pontos naturais e suas configurações de ciclo.
- `habitats.geojson`: geometrias de habitat.
- `nests.geojson`: geometrias dos nests.
- `profiles.json`: intervalos e duração dos encontros.
- `pools.json`: espécies elegíveis e pesos relativos.
- `modifiers.json`: modificadores contextuais.

## Formato dos pontos

Cada Feature Point de `spawn-points.geojson` deve usar longitude/latitude na geometria e estes campos em `properties`:

```json
{
  "id": "spawn-point-unique-id",
  "profileId": "wild-default",
  "scheduleOffsetSeconds": 1200,
  "enabled": true,
  "habitatId": "urban"
}
```

`habitatId` é opcional. O offset deve ficar entre zero e o intervalo configurado no perfil. IDs precisam ser estáveis entre atualizações do dataset.

## Situação inicial

As coleções geográficas começam vazias intencionalmente. O repositório ainda não possui uma fonte validada de coordenadas de spawn points. Não copiar POIs para este arquivo nem gerar pontos em volta dos jogadores: POIs e spawns são conjuntos distintos. Um dataset geográfico só deve ser adicionado quando houver uma fonte e uma regra de distribuição explicitamente documentadas.

O perfil inicial usa uma janela de 30 minutos em ciclos de 60 minutos. O pool contém somente Dorimon porque é a única espécie cadastrada no catálogo do jogo atualmente. Esses parâmetros são configuração inicial do Digimon GO, não uma afirmação sobre a implementação interna do Pokémon GO.
