# Digimon Catalog

The canonical species name is the Japanese reference romanization used by the Digimon Reference Book. The `name` field is the canonical display name and `japaneseName` preserves the original Japanese spelling. Do not replace canonical IDs or names with dub-localized variants.

## Species records and Digital Encyclopedia

Every species has one canonical JSON record under `src/GameData/Catalogs/digimons/<id>.json`. Each record stores its Japanese name, stage, Fields, `attackIds`, base stats, full description, Wikimon reference URL, and capture settings. The files in `src/GameData/Digimon` are typed adapters over those JSON records. Species records contain only attack IDs; move names, types, elements, damage, and cooldowns live once in `src/GameData/Catalogs/attacks.json`. Resolve moves through `getDigimonAttacks` rather than copying attack definitions into species data. The backend synchronizes these same JSON files during its build; the game does not request static catalog metadata at runtime.

The Digital Encyclopedia is accessible from the main menu. Its species list supports searching by name, Japanese name, stage, attribute, and Field. Selecting a species displays its artwork, canonical name, stage, attribute, Fields, description, base stats, and the attacks referenced by its `attackIds`. Do not display a numeric list index, Japanese name, species ID, reference link, or capture profile on the Encyclopedia detail screen. Keep the screen data-driven: update species data in the species record and attack data in the central attack registry.

All 38 records in this catalogue resolve to `stage: 'In-Training'` through `createInTrainingSpecies`. This catalogue pass contains no Fresh / Baby I or Rookie species.

## In-Training roster

### Digimon Adventure 02

- **Chibimon (チビモン):** V-mon.
- **Poromon (ポロモン):** Hawkmon.
- **Upamon (ウパモン):** Armadimon.
- **Minomon (ミノモン):** Wormmon.
- **Tokomon (トコモン):** Patamon; existing record.
- **Nyaromon (ニャロモン):** Tailmon; existing record.

### Digimon Tamers

- **Gigimon (ギギモン):** Guilmon.
- **Gummymon (グミモン):** Terriermon.
- **Pokomon (ポコモン):** Renamon.
- **Hopmon (ホップモン):** Monodramon → Cyberdramon.
- **Chocomon (チョコモン):** Lopmon.
- **Yarmon (ヤーモン):** Impmon.

### Digimon Savers

- **Koromon (コロモン):** Agumon; existing record.
- **Wanyamon (ワニャモン):** Gaomon.
- **Budmon (バドモン):** Lalamon.
- **Poromon (ポロモン):** Falcomon (2006); shared with Hawkmon, one record.

Wanyamon is included for the Gaomon line based on a documented game evolution route; it is not presented as an evolution shown in the Savers anime.

### Additional canonical species

These 17 species were added as In-Training Digimon using their Japanese romanized names:

- **Shaomon (シャオモン)** — Xiaomon.
- **Tsumemon (ツメモン)**.
- **Puchimeramon (プチメラモン)** — Peti Meramon.
- **Pagumon (パグモン)**.
- **Munmon (ムンモン)** — Moonmon.
- **Kyokyomon (キョキョモン)**.
- **Furimon (フリモン)** — Frimon.
- **Furafimon (フラフィモン)** — Fluffymon.
- **Chicchimon (チッチモン)**.
- **Chappumon (チャップモン)** — Chapmon.
- **Kapurimon (カプリモン)** — Caprimon.
- **Baumon (バウモン)** — Bowmon.
- **Bosamon (ボサモン)**.
- **Bibimon (ビビモン)**.
- **Pusurimon (プスリモン)**.
- **Puyoyomon (プヨヨモン)**.
- **Sakuttomon (サクットモン)**.

Herissmon is not part of this roster; Pusurimon is the requested species.

### Existing baseline species

- **Dorimon (ドリモン)**
- **Tunomon (ツノモン)**
- **Pyocomon (ピョコモン)**
- **Mochimon (モチモン)**
- **Tanemon (タネモン)**
- **Pukamon (プカモン)**

The roster contains 38 distinct In-Training species. Shared species such as Poromon, Koromon, Tokomon, and Nyaromon are stored once.

## Japanese reference names

Canonical Japanese romanization takes precedence over localized dub spellings:

- Tunomon, not Tsunomon.
- Pyocomon, not Yokomon.
- Mochimon, not Motimon.
- Pukamon, not Bukamon.
- Pokomon, not Viximon.
- Chocomon, not Kokomon.
- Yarmon, not Yaamon.

## Fields

Every species record must have at least one Field; empty `fields` arrays are not allowed in the game catalogue. Preserve a Field explicitly listed by a reference source. When a source does not list one, assign the closest existing Field using the species profile's own design, habitat, type, and ecology. Do not derive a Field solely from a partner, an evolution route, or a shared species line.

The franchise's Field system allows some Digimon to have no canonical Field. This game catalogue still requires a value for every species, so inferred assignments are gameplay classifications rather than claims that the Digimon Reference Book explicitly lists that Field. Use `Unknown` only when none of the other Field definitions is a defensible match.

## Base-stat balance

The Digimon Reference Book describes Baby II / In-Training Digimon as unable to fight and generally having poor offensive capability. The base-stat scale therefore keeps attack modest across this stage. Individual differences reflect the profile descriptions: shells and protective traits lean toward defense; mobility, bites, ramming, or poison techniques receive a restrained attack increase; stamina represents the ability to keep moving or endure. These are Digimon GO gameplay values, not official franchise statistics.

| Species      | Attack | Defense | Stamina |
| ------------ | -----: | ------: | ------: |
| Baumon       |     39 |      42 |      57 |
| Bibimon      |     42 |      37 |      55 |
| Bosamon      |     37 |      45 |      58 |
| Budmon       |     38 |      40 |      58 |
| Chappumon    |     36 |      45 |      60 |
| Chibimon     |     30 |      38 |      55 |
| Chicchimon   |     38 |      40 |      58 |
| Chocomon     |     22 |      43 |      59 |
| Dorimon      |     40 |      38 |      56 |
| Furafimon    |     42 |      36 |      54 |
| Furimon      |     40 |      43 |      53 |
| Gigimon      |     42 |      34 |      55 |
| Gummymon     |     34 |      35 |      60 |
| Hopmon       |     30 |      50 |      56 |
| Kapurimon    |     42 |      46 |      50 |
| Koromon      |     28 |      38 |      56 |
| Kyokyomon    |     42 |      40 |      54 |
| Minomon      |     22 |      55 |      54 |
| Mochimon     |     30 |      48 |      59 |
| Munmon       |     36 |      42 |      58 |
| Nyaromon     |     26 |      38 |      56 |
| Pagumon      |     39 |      38 |      55 |
| Pokomon      |     36 |      35 |      56 |
| Poromon      |     24 |      39 |      57 |
| Puchimeramon |     44 |      36 |      52 |
| Pukamon      |     32 |      36 |      59 |
| Pusurimon    |     43 |      40 |      53 |
| Puyoyomon    |     37 |      43 |      59 |
| Pyocomon     |     24 |      38 |      58 |
| Sakuttomon   |     46 |      39 |      52 |
| Shaomon      |     40 |      42 |      52 |
| Tanemon      |     22 |      51 |      56 |
| Tokomon      |     38 |      31 |      53 |
| Tsumemon     |     42 |      38 |      54 |
| Tunomon      |     26 |      40 |      54 |
| Upamon       |     26 |      38 |      56 |
| Wanyamon     |     38 |      34 |      56 |
| Yarmon       |     30 |      36 |      55 |

The `attribute` field remains `None` for this stage. The move assignment to `fast` or `charged`, element, damage, cooldown, IVs, and CP are Digimon GO game rules, not official values.

## Spawn distribution

The natural `wild-common` pool now includes all 38 In-Training species. Weights are relative values, not percentages or official rarity data:

- Weight **4**: Dorimon, Koromon, Tokomon, Nyaromon, Chibimon, Poromon, Upamon.
- Weight **2**: Tunomon, Pyocomon, Mochimon, Tanemon, Pukamon, Gigimon, Gummymon, Minomon, Wanyamon, Budmon.
- Weight **1**: Pokomon, Hopmon, Chocomon, Yarmon, Baumon, Bibimon, Bosamon, Chappumon, Chicchimon, Furafimon, Furimon, Kapurimon, Kyokyomon, Munmon, Pagumon, Puchimeramon, Pusurimon, Puyoyomon, Sakuttomon, Shaomon, Tsumemon.

The tiers are a first-pass gameplay distribution. Pokomon receives a lower rate because its profile describes it as appearing only on moonlit nights and being difficult to spot; the remaining weights are internal tuning and should be revisited with encounter data. The natural pool is version 5 and the spawn dataset is version 5.

The nest-migration pool lives on the separate `feature/spawn-nests` branch. Its entries must be synchronized with this 38-species catalogue as an integration change after the catalogue is available on that branch; do not introduce nest entries that resolve to species missing from the active build.

## Artwork

The `image` property is optional. When a species has no dedicated image, or its image fails to load, the shared `DigimonArtwork` component uses `public/digimons/fallback.svg`. Capture, collection, and details screens share this component.

## Sources

Every species file links directly to its reference page through `referenceUrl`.
Additional references for the imported species: [Xiaomon](https://wikimon.net/Xiaomon), [Tsumemon](https://wikimon.net/Tsumemon), [Peti Meramon](https://wikimon.net/Peti_Meramon), [Pagumon](https://wikimon.net/Pagumon), [Moonmon](https://wikimon.net/Moonmon), [Kyokyomon](https://wikimon.net/Kyokyomon), [Frimon](https://wikimon.net/Frimon), [Fluffymon](https://wikimon.net/Fluffymon), [Chicchimon](https://wikimon.net/Chicchimon), [Chapmon](https://wikimon.net/Chapmon), [Caprimon](https://wikimon.net/Caprimon), [Bowmon](https://wikimon.net/Bowmon), [Bosamon](https://wikimon.net/Bosamon), [Bibimon](https://wikimon.net/Bibimon), [Pusurimon](https://wikimon.net/Pusurimon), [Puyoyomon](https://wikimon.net/Puyoyomon) and [Sakuttomon](https://wikimon.net/Sakuttomon).

- [Baby II / In-Training stage](https://wikimon.net/Baby_II)
- [Digimon Adventure 02](https://wikimon.net/Digimon_Adventure_02)
- [Digimon Tamers](https://wikimon.net/Digimon_Tamers)
- [Digimon Savers](https://wikimon.net/Digimon_Savers)
- [Digimon Fields](https://wikimon.net/Field)

### Field verification

The franchise defines Fields using habitat, Type, ecology, and behavior, and recognizes that a species may be associated with multiple Fields or none. The game catalogue requires one or more values for each species. The table distinguishes Fields stated by reference material from best-fit gameplay classifications assigned from the species' own profile. Best-fit values are not presented as explicit Reference Book listings.

## Fields por espécie

| Species             | Field                            | Basis                                         |
| ------------------- | -------------------------------- | --------------------------------------------- |
| Baumon              | Nature Spirits                   | Best-fit: quadruped, furred beast             |
| Bibimon             | Nature Spirits                   | Best-fit: four-legged beast                   |
| Bosamon             | Nature Spirits                   | Best-fit: long-eared beast                    |
| Budmon              | Jungle Troopers                  | Best-fit: Plant Digimon                       |
| Chappumon           | Deep Savers                      | Best-fit: aquatic habitat                     |
| Chibimon (Chicomon) | Dragon's Roar                    | Reference                                     |
| Chicchimon          | Wind Guardians                   | Best-fit: bird                                |
| Chocomon            | Nature Spirits                   | Best-fit: small beast-like Digimon            |
| Dorimon             | Nature Spirits                   | Best-fit: wild, beast-like Digimon            |
| Furafimon           | Wind Guardians                   | Best-fit: small forest bird                   |
| Furimon             | Nature Spirits                   | Best-fit: small beast-like Digimon            |
| Gigimon             | Dragon's Roar                    | Reference                                     |
| Gummymon            | Nature Spirits                   | Best-fit: lesser beast                        |
| Hopmon              | Metal Empire                     | Reference                                     |
| Kapurimon           | Metal Empire, Nightmare Soldiers | Reference                                     |
| Koromon             | Virus Busters                    | Reference                                     |
| Kyokyomon           | Unknown                          | Best-fit: no clear Field match                |
| Minomon             | Jungle Troopers                  | Best-fit: insect-like, plant-dwelling Digimon |
| Mochimon            | Nature Spirits                   | Reference                                     |
| Munmon              | Unknown                          | Best-fit: unusual, moonlit droplet Digimon    |
| Nyaromon            | Virus Busters                    | Reference                                     |
| Pagumon             | Nightmare Soldiers               | Best-fit: devil-themed Digimon                |
| Pokomon             | Nature Spirits                   | Best-fit: fox-like beast                      |
| Poromon             | Wind Guardians                   | Reference                                     |
| Puchimeramon        | Nightmare Soldiers               | Reference                                     |
| Pukamon             | Deep Savers                      | Reference                                     |
| Pusurimon           | Nature Spirits                   | Best-fit: quadruped beast                     |
| Puyoyomon           | Deep Savers                      | Best-fit: jellyfish-like aquatic Digimon      |
| Pyocomon            | Wind Guardians                   | Reference                                     |
| Sakuttomon          | Unknown                          | Best-fit: unusual living blade                |
| Shaomon             | Nature Spirits                   | Best-fit: quadruped Digimon                   |
| Tanemon             | Jungle Troopers                  | Best-fit: Plant Digimon                       |
| Tokomon             | Virus Busters                    | Reference                                     |
| Tsumemon            | Jungle Troopers                  | Best-fit: insect-like Digimon                 |
| Tunomon             | Nature Spirits                   | Best-fit: small beast-like Digimon            |
| Upamon              | Deep Savers                      | Reference                                     |
| Wanyamon            | Nature Spirits                   | Reference                                     |
| Yarmon              | Nightmare Soldiers               | Best-fit: impish, mischievous Digimon         |

The Field definitions and their scope follow [Wikimon's Field reference](https://wikimon.net/Field). Individual species profiles are linked by each record's `referenceUrl`.
