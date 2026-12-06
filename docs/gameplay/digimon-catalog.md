# Digimon Catalog

The canonical species name is the Japanese reference romanization used by the Digimon Reference Book. The `name` field is the canonical display name and `japaneseName` preserves the original Japanese spelling. Do not replace canonical IDs or names with dub-localized variants.

## Species data and Digidex descriptions

Each species has an individual data file under `src/GameData/Digimon/<Species>.digimon.ts`. The file stores canonical identifiers, Japanese spelling, stage, Fields, attacks, provisional base stats, a `descriptionKey`, and the Wikimon `referenceUrl`.

The `descriptionKey` points into the active language catalog. Descriptions are not copied into species records or UI components. The current application supports English only; new languages must add matching description keys to their own language catalog and be registered through the existing localization system. Digidex UI should render a description with `getTexts(species.descriptionKey)`.

## In-Training coverage

The entries below are Baby II / In-Training forms of the main partner Digimon. Fresh / Baby I forms and Rookie partners are intentionally not added in this pass.

### Digimon Adventure 02

| In-Training species | Japanese | Partner line | Field |
| --- | --- | --- | --- |
| `Chibimon` | チビモン | V-mon | — |
| `Poromon` | ポロモン | Hawkmon | Wind Guardians |
| `Upamon` | ウパモン | Armadimon | Deep Savers |
| `Minomon` | ミノモン | Wormmon | — |
| `Tokomon` | トコモン | Patamon (already in catalog) | Virus Busters |
| `Nyaromon` | ニャロモン | Tailmon (already in catalog) | Virus Busters |

### Digimon Tamers

| In-Training species | Japanese | Partner line | Field |
| --- | --- | --- | --- |
| `Gigimon` | ギギモン | Guilmon | Dragon's Roar |
| `Gummymon` | グミモン | Terriermon | — |
| `Pokomon` | ポコモン | Renamon | — |
| `Hopmon` | ホップモン | Monodramon → Cyberdramon | Metal Empire |
| `Chocomon` | チョコモン | Lopmon | — |
| `Yarmon` | ヤーモン | Impmon | — |

### Digimon Savers

| In-Training species | Japanese | Partner line | Field |
| --- | --- | --- | --- |
| `Koromon` | コロモン | Agumon (already in catalog) | Virus Busters |
| `Wanyamon` | ワニャモン | Gaomon | Nature Spirits |
| `Budmon` | バドモン | Lalamon | — |
| `Poromon` | ポロモン | Falcomon (2006; shared with Hawkmon) | Wind Guardians |

Wanyamon is included for the Gaomon line based on the documented game evolution route; it is not presented as an evolution shown in the Savers anime.

### Existing baseline species

These entries were already part of the catalogue and remain available:

| ID | Canonical name | Japanese | Field |
| --- | --- | --- | --- |
| `dorimon` | Dorimon | ドリモン | Nature Spirits |
| `koromon` | Koromon | コロモン | Virus Busters |
| `tunomon` | Tunomon | ツノモン | — |
| `pyocomon` | Pyocomon | ピョコモン | Wind Guardians |
| `mochimon` | Mochimon | モチモン | Nature Spirits |
| `tanemon` | Tanemon | タネモン | — |
| `pukamon` | Pukamon | プカモン | Deep Savers |
| `tokomon` | Tokomon | トコモン | Virus Busters |
| `nyaromon` | Nyaromon | ニャロモン | Virus Busters |

The catalog contains 21 distinct In-Training species after this update. A species shared by more than one partner line, such as Poromon, is stored only once.

## Japanese reference names

Canonical Japanese romanization takes precedence over localized dub spellings. Examples:

- Tunomon, not Tsunomon.
- Pyocomon, not Yokomon.
- Mochimon, not Motimon.
- Pukamon, not Bukamon.
- Pokomon, not Viximon.
- Chocomon, not Kokomon.
- Yarmon, not Yaamon.

## Artwork

The `image` property is optional. When a species has no dedicated image, or its image fails to load, the shared `DigimonArtwork` component uses `public/digimons/fallback.svg`. Capture, collection, and details screens share this component.

## Fields

Fields are copied only when the reference profile identifies one. An empty `fields` array means no Field is listed by the source; do not infer it from appearance, partner line, or evolution family.

## Attacks and provisional stats

Attack names and source descriptions follow the Wikimon species profiles. The assignment to `fast` or `charged`, element, damage, and cooldown are Digimongo gameplay values, not official franchise stats. Where the source profile lists only one suitable technique, a generic `Tackle` may be added as a gameplay-only basic attack so the species still has a fast and a charged move.

The 12 newly added species currently use neutral provisional base stats (60 / 60 / 60). Existing species retain their current values. Their attributes and all battle values remain provisional. The next catalogue-balancing pass must compare the species descriptions and documented characteristics, then assign attack, defense, stamina and spawn weights consistently across the expanded roster.

## Spawn distribution

This catalogue expansion deliberately does not modify `public/data/spawns/pools.json` or the nest pools. The current spawn weights were authored for the earlier nine-species catalogue and must not be treated as a balanced distribution for all 21 species. Redesign the wild and nest distributions together after the catalogue has grown further, and increment the relevant pool and dataset versions in that dedicated change.

## Sources

All individual species files link to their reference page through `referenceUrl`.

- Adventure 02 partner lines: [Digimon Adventure 02 — Wikimon](https://wikimon.net/Digimon_Adventure_02)
- Tamers partner and evolution lines: [Digimon Tamers — Wikimon](https://wikimon.net/Digimon_Tamers)
- Savers partner lines: [Digimon Savers — Wikimon](https://wikimon.net/Digimon_Savers)
- [Chibimon](https://wikimon.net/Chibimon), [Poromon](https://wikimon.net/Poromon), [Upamon](https://wikimon.net/Upamon), [Minomon](https://wikimon.net/Minomon)
- [Gigimon](https://wikimon.net/Gigimon), [Gummymon](https://wikimon.net/Gummymon), [Pokomon](https://wikimon.net/Pokomon), [Hopmon](https://wikimon.net/Hopmon), [Chocomon](https://wikimon.net/Chocomon), [Yarmon](https://wikimon.net/Yarmon)
- [Wanyamon](https://wikimon.net/Wanyamon), [Budmon](https://wikimon.net/Budmon)
- [Digimon Fields](https://wikimon.net/Field)
