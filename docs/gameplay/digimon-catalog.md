# Catálogo de Digimon

O nome de referência é sempre o nome japonês romanizado usado pelo Digimon Reference Book. O campo `name` é o nome de referência exibido no jogo; `japaneseName` preserva a escrita em kana. Não usar nomes localizados de dublagens como IDs ou nomes canônicos.

| ID         | Nome de referência | Japonês    | Estágio     | Field          |
| ---------- | ------------------ | ---------- | ----------- | -------------- |
| `dorimon`  | Dorimon            | ドリモン   | In-Training | Nature Spirits |
| `koromon`  | Koromon            | コロモン   | In-Training | Virus Busters  |
| `tunomon`  | Tunomon            | ツノモン   | In-Training | —              |
| `pyocomon` | Pyocomon           | ピョコモン | In-Training | Wind Guardians |
| `mochimon` | Mochimon           | モチモン   | In-Training | Nature Spirits |
| `tanemon`  | Tanemon            | タネモン   | In-Training | —              |
| `pukamon`  | Pukamon            | プカモン   | In-Training | Deep Savers    |
| `tokomon`  | Tokomon            | トコモン   | In-Training | Virus Busters  |
| `nyaromon` | Nyaromon           | ニャロモン | In-Training | Virus Busters  |

Os nomes de referência japoneses não são substituídos por variantes localizadas: por exemplo, Tunomon (não Tsunomon), Pyocomon (não Yokomon), Mochimon (não Motimon) e Pukamon (não Bukamon).

## Arte

As oito novas espécies ainda não possuem arquivos de arte dedicados no repositório. O campo `image` é opcional e a interface usa `public/digimons/fallback.svg` quando a arte está ausente ou quando a imagem falha ao carregar. A captura, a coleção e os detalhes compartilham o componente `DigimonArtwork`. Ao adicionar uma arte final, basta definir o caminho local em `image`.

## Ataques e balanceamento

Os nomes das técnicas abaixo seguem as páginas de referência. A escolha entre fast e charged, os elementos, dano e cooldown são parâmetros de balanceamento do Digimongo; não são estatísticas oficiais da franquia.

- **Koromon:** Awa, San no Awa, Poyoyon Tackle.
- **Tunomon:** Awa, San no Awa, Tackle.
- **Pyocomon:** Awa, Shabon Flower.
- **Mochimon:** Awa, Shinshukusei no aru Awa.
- **Tanemon:** Awa, Nenchakusei no Awa, Tackle.
- **Pukamon:** Awa, Kuuki no Awa, Shabon no Awa.
- **Tokomon:** Awa, Kamitsuki, San no Awa.
- **Nyaromon:** Awa, Fox Tail.

Espécies sem Field indicado na página de referência usam `fields: []`; não inferir o Field apenas pela aparência ou pela linha evolutiva.

## Referências

- [Koromon — Wikimon](https://wikimon.net/Koromon)
- [Tunomon — Wikimon](https://wikimon.net/Tunomon)
- [Pyocomon — Wikimon](https://wikimon.net/Pyocomon)
- [Mochimon — Wikimon](https://wikimon.net/Mochimon)
- [Tanemon — Wikimon](https://wikimon.net/Tanemon)
- [Pukamon — Wikimon](https://wikimon.net/Pukamon)
- [Tokomon — Wikimon](https://wikimon.net/Tokomon)
- [Nyaromon — Wikimon](https://wikimon.net/Nyaromon)
- [Digimon Fields — Wikimon](https://wikimon.net/Field)
