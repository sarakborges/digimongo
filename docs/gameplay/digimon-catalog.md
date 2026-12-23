# Digimon Catalog

The canonical species name is the Japanese reference romanization used by the Digimon Reference Book. The `name` field is the canonical display name and `japaneseName` preserves the original Japanese spelling. Do not replace canonical IDs or names with dub-localized variants.

## Species records and Digital Encyclopedia

Every species has one canonical JSON record under `src/GameData/Catalogs/digimons/<id>.json`. Each record stores its Japanese name, stage, Fields, `attackIds`, base stats, full description, Wikimon reference URL, and capture settings. The files in `src/GameData/Digimon` are typed adapters over those JSON records. Species records contain `attackIds` for combat and may include `referenceAttacks` as display-only names. Combat move names, types, elements, damage, and cooldowns live once in `src/GameData/Catalogs/attacks.json`; reference-only move metadata lives in `src/GameData/Catalogs/reference-attacks.json`. Resolve combat moves through `getDigimonAttacks` and reference moves through `getDigimonReferenceAttacks` rather than copying attack definitions into species data. The backend synchronizes these same JSON files during its build; the game does not request static catalog metadata at runtime.

The Digital Encyclopedia is accessible from the main menu. Its species list supports searching by name, Japanese name, stage, attribute, and Field. Selecting a species displays its artwork, canonical name, stage, attribute, Fields, description, base stats, and the attacks referenced by its `attackIds`. Do not display a numeric list index, Japanese name, species ID, reference link, or capture profile on the Encyclopedia detail screen. Keep the screen data-driven: update species data in the species record and attack data in the central attack registry.

The catalogue contains 38 In-Training species and is being extended with their primary Rookie evolutions. Rookie records use the same canonical JSON + typed-adapter structure and are excluded from wild spawn pools unless a later spawn change explicitly opts them in.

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

## Rookie evolution imports

- **Koromon → Agumon:** the classic partner line. Agumon's profile lists Vaccine as its attribute and the supported Fields used by this game catalog.
- **Dorimon → DORUmon:** the direct evolution listed in the Digimon Reference Book and game evolution references.
- **Gigimon → Guilmon:** Takato's partner line in Digimon Tamers; Wikimon lists Gigimon among Guilmon's Baby II evolutions.
- **Chibimon → V-mon:** Daisuke's partner line in Digimon Adventure 02; Wikimon lists V-mon as an evolution of Chibimon.
- **Chocomon → Lopmon:** Lopmon's Baby II form in Digimon Tamers; the Wikimon profile lists Chocomon among its evolutions from Baby II.
- **Gummymon → Terriermon:** Henry's partner line in Digimon Tamers; the Wikimon profile lists Gummymon among Terriermon's previous forms.
- **Poromon → Hawkmon:** Miyako's partner line in Digimon Adventure 02; Wikimon lists Poromon among Hawkmon's previous forms.
- **Upamon → Armadimon:** Iori's partner line in Digimon Adventure 02; Wikimon lists Upamon among Armadimon's previous forms.
- **Tokomon → Patamon:** Takeru's partner line in Digimon Adventure; Wikimon explicitly documents Patamon evolving from Tokomon.
- **Nyaromon → Plotmon (Salamon in the English dub):** the Rookie form before Tailmon; Wikimon lists Nyaromon among Plotmon's previous forms.
- **Minomon → Wormmon:** Ken's partner line in Digimon Adventure 02; Wikimon lists Minomon among Wormmon's previous forms.
- **Pokomon → Renamon:** Ruki's partner line in Digimon Tamers; Wikimon lists Pokomon among Renamon's previous forms.
- **Hopmon → Monodramon:** the Rookie route documented for Hopmon in Wikimon's evolution references; Monodramon is a Vaccine Small Dragon Digimon.
- **Wanyamon → Gaomon:** the evolution route documented in Digimon Story games; Gaomon is also Thomas's partner in Digimon Savers, but this is not shown as its anime evolution.
- **Budmon → Lalamon:** the evolution route documented in Digimon Story: Sunburst & Moonlight; Lalamon is Yoshino's partner in Digimon Savers.
- **Tunomon → Gabumon:** Yamato's partner line in Digimon Adventure; Wikimon documents Gabumon evolving from Tunomon in several games.
- **Tanemon → Palmon:** Mimi's partner line in Digimon Adventure; the Digimon Reference Book profile explicitly says Palmon evolved from Tanemon.
- **Pukamon → Gomamon:** Joe's partner line in Digimon Adventure; Wikimon documents Gomamon evolving from Pukamon in several virtual pets and games.
- **Pyocomon → Piyomon:** Sora's partner line in Digimon Adventure; the anime, Digivice, and multiple game references document this direct evolution.
- **Mochimon → Tentomon:** Koushiro's partner line in Digimon Adventure; Wikimon documents this direct evolution in the anime, Digivice, and several virtual pets.
- **Tsumemon → Keramon:** the direct evolution stated in Keramon's Digimon Reference Book profile and the Digimon Story: Sunburst & Moonlight entry.
- **Pagumon → Gazimon:** an evolution route listed in Digimon Championship; Gazimon's profile identifies its claw attacks and Paralyze Breath.
- **Puchimeramon (Peti Meramon) → Candmon:** a direct route listed in Digimon RPG and Digimon Championship; Candmon's reference profile documents Bonfire and Melt Wax.
- **Munmon (Moonmon) → Lunamon:** the direct evolution listed in Digimon Story: Sunburst & Moonlight and Digimon Championship; Lunamon is Sayo's partner in Moonlight.
- **Kyokyomon → Ryudamon:** the direct evolution listed for the Vital Bracelet BE; Ryudamon is also Ryoma's partner in Digimon Bilievers.
- **Furafimon (Fluffymon) → Pteromon:** the direct evolution listed in Pteromon's Wikimon profile and its Digimon Liberator partner line.
- **Chicchimon → Falcomon (2006 Anime Version):** the direct evolution listed in Digimon Story: Lost Evolution; this is the 2006 anime subspecies, not the original Falcomon.

- **Furimon (Frimon) → Liollmon:** a direct route listed by Digimon Accel Justice Genome; the Liollmon profile lists Vaccine, Nature Spirits, Lio Claw, and Critical Bite.

- **Kapurimon (Caprimon) → Hagurumon:** a direct evolution listed in Digimon Championship, Digimon Story: Sunburst & Moonlight, and Digimon Story: Lost Evolution. Hagurumon has the official Field Metal Empire and Virus attribute.

- **Bowmon → Loogamon:** the direct Rookie evolution of Bowmon; the Wikimon profile identifies Virus, Nightmare Soldiers, Howling Fire, and Spiral Bite. Loogarmon is its Adult evolution, not a Rookie.

- **Bosamon → Angoramon:** the direct evolution listed in the Vital Bracelet Digital Monster and other Wikimon references; Angoramon is Ruri's partner in Digimon Ghost Game.

- **Bibimon → Pulsemon:** the direct evolution listed for the Vital Bracelet Digital Monster and Vital Bracelet BE, and in the Digimon Seekers partner profile for Leon Alexander. Nature Spirits is an internal gameplay Field classification, not an official Field listing.

- **Chappumon (Chapmon) → Kamemon:** a direct evolution listed in the Digivice iC 20X route; Kamemon's profile lists Data, Deep Savers, Pointer Arrow, and 'met Tackle.

- **Pusurimon → Herissmon:** the evolved form stated in the V-Jump reference; the profile lists Data, Lightning Fur, and Kenzan Dive. Nature Spirits is an internal gameplay Field classification, not an official listing.

- **Puyoyomon → Jellymon:** an evolution listed in the Vital Bracelet Digital Monster and Vital Bracelet BE, and shown in the EX12-023 card. Jellymon's profile confirms Data, Deep Savers, Bibi Thunder, and Volt Knuckle.

- **Sakuttomon → Ludomon:** the direct route listed in Wikimon's Virtual Pet and Digimon Card Game evolution references. The profile confirms Data and Wall Rake; Metal Empire is an internal gameplay Field classification.

- **Shaomon (Xiaomon) → Labramon:** the direct evolution listed in Labramon's Wikimon profile; the profile confirms Vaccine, Nature Spirits, Nightmare Soldiers, Cure Liqueur, and Retriever-bark.

- **Yarmon → Impmon:** the direct evolution listed in Digimon Tamers, Digimon Story, and the virtual pet evolution references; Impmon's profile confirms Virus, Nightmare Soldiers, Summon, and Night of Fire.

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

The shared Field catalog is defined in `src/GameData/Catalogs/fields.json`. It contains exactly these nine supported Fields: Dark Area (DA), Dragon's Roar (DR), Deep Savers (DS), Jungle Troopers (JT), Metal Empire (ME), Nightmare Soldiers (NSO), Nature Spirits (NSP), Virus Busters (VB) and Wind Guardians (WG). Species records and Field Codes must use only these canonical names. Field images remain in `public/fields` and use the matching lowercase Field ID as their filename.

Each supported Field has one corresponding Digitama definition in `src/GameData/Catalogs/digitamas.json`. New Digitamas store that definition's ID in `digitamaId`; older Digitamas without a Field-specific ID remain readable.

Use the Field listed by the species reference profile whenever one is available. When a profile does not list a Field, the game catalogue assigns an internal gameplay classification based on the species description and the established Field themes (habitat, ecology, and creature type). These assigned values are not official franchise listings. Every playable species must have at least one Field; the table at the end marks gameplay classifications explicitly.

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

The `attribute` field is `No Attribute` for this stage. The move assignment to `fast` or `charged`, element, damage, cooldown, IVs, and CP are Digimon GO game rules, not official values.

## Reference attack metadata

`referenceAttacks` preserves the move names listed in each species reference profile. These moves display element, damage, and cooldown from the reference-attack metadata catalog. Existing combat moves reuse their values from `attacks.json`; additional reference-only moves use the Digimon GO balancing scale. Element assignments follow explicit technique cues where available and use `Null` for physical or ambiguous techniques. Damage and cooldown values are gameplay tuning, not official franchise statistics.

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
Additional references for the imported species: [Agumon](https://wikimon.net/Agumon), [DORUmon](https://wikimon.net/DORUmon), [Guilmon](https://wikimon.net/Guilmon), [V-mon](https://wikimon.net/V-mon), [Lopmon](https://wikimon.net/Lopmon), [Terriermon](https://wikimon.net/Terriermon), [Hawkmon](https://wikimon.net/Hawkmon), [Armadimon](https://wikimon.net/Armadimon), [Patamon](https://wikimon.net/Patamon), [Plotmon](https://wikimon.net/Plotmon), [Wormmon](https://wikimon.net/Wormmon), [Renamon](https://wikimon.net/Renamon), [Monodramon](https://wikimon.net/Monodramon), [Gaomon](https://wikimon.net/Gaomon), [Lalamon](https://wikimon.net/Lalamon), [Gabumon](https://wikimon.net/Gabumon), [Palmon](https://wikimon.net/Palmon), [Gomamon](https://wikimon.net/Gomamon), [Piyomon](https://wikimon.net/Piyomon), [Tentomon](https://wikimon.net/Tentomon), [Keramon](https://wikimon.net/Keramon), [Gazimon](https://wikimon.net/Gazimon), [Candmon](https://wikimon.net/Candmon), [Lunamon](https://wikimon.net/Lunamon), [Ryudamon](https://wikimon.net/Ryudamon), [Pteromon](https://wikimon.net/Pteromon), [Falcomon (2006 Anime Version)](https://wikimon.net/Falcomon_%282006_Anime_Version%29), [Xiaomon](https://wikimon.net/Xiaomon), [Tsumemon](https://wikimon.net/Tsumemon), [Peti Meramon](https://wikimon.net/Peti_Meramon), [Pagumon](https://wikimon.net/Pagumon), [Moonmon](https://wikimon.net/Moonmon), [Kyokyomon](https://wikimon.net/Kyokyomon), [Frimon](https://wikimon.net/Frimon), [Fluffymon](https://wikimon.net/Fluffymon), [Chicchimon](https://wikimon.net/Chicchimon), [Chapmon](https://wikimon.net/Chapmon), [Caprimon](https://wikimon.net/Caprimon), [Bowmon](https://wikimon.net/Bowmon), [Bosamon](https://wikimon.net/Bosamon), [Bibimon](https://wikimon.net/Bibimon), [Pusurimon](https://wikimon.net/Pusurimon), [Puyoyomon](https://wikimon.net/Puyoyomon) and [Sakuttomon](https://wikimon.net/Sakuttomon).

- [Baby II / In-Training stage](https://wikimon.net/Baby_II)
- [Digimon Adventure 02](https://wikimon.net/Digimon_Adventure_02)
- [Digimon Tamers](https://wikimon.net/Digimon_Tamers)
- [Digimon Savers](https://wikimon.net/Digimon_Savers)
- [Digimon Fields](https://wikimon.net/Field)

### Official and gameplay Field values

Fields explicitly listed on a species profile are preserved as source-listed values. The remaining species receive a gameplay classification derived from their documented profile traits and the Field descriptions. This fills the in-game classification required by collection filters and profile statistics; it must not be represented as an official Field listing. The species table distinguishes these assignments with `(game classification)`.

## Fields definidos por espécie

Os Fields sem a marcação abaixo são os que constam no perfil da espécie. Os marcados como **classificação do jogo** foram atribuídos a partir da descrição e da ecologia da espécie para que todos os Digimon tenham ao menos um Field utilizável no jogo; não são listagens oficiais da franquia.

| Espécie             | Field                                    |
| ------------------- | ---------------------------------------- |
| Baumon              | Nature Spirits (game classification)     |
| Bibimon             | Nature Spirits (game classification)     |
| Bosamon             | Nature Spirits (game classification)     |
| Budmon              | Jungle Troopers (game classification)    |
| Chappumon           | Deep Savers (game classification)        |
| Chicchimon          | Wind Guardians (game classification)     |
| Chibimon (Chicomon) | Dragon's Roar                            |
| Chocomon            | Nature Spirits (game classification)     |
| Dorimon             | Nature Spirits (game classification)     |
| Furafimon           | Wind Guardians (game classification)     |
| Furimon             | Dragon's Roar (game classification)      |
| Gigimon             | Dragon's Roar                            |
| Gummymon            | Nature Spirits (game classification)     |
| Hopmon              | Metal Empire                             |
| Kapurimon           | Metal Empire, Nightmare Soldiers         |
| Koromon             | Virus Busters                            |
| Kyokyomon           | Dragon's Roar (game classification)      |
| Minomon             | Jungle Troopers (game classification)    |
| Mochimon            | Nature Spirits                           |
| Munmon              | Nightmare Soldiers (game classification) |
| Nyaromon            | Virus Busters                            |
| Pagumon             | Nightmare Soldiers (game classification) |
| Pokomon             | Nightmare Soldiers (game classification) |
| Poromon             | Wind Guardians                           |
| Puchimeramon        | Nightmare Soldiers                       |
| Pukamon             | Deep Savers                              |
| Pusurimon           | Nature Spirits (game classification)     |
| Puyoyomon           | Deep Savers (game classification)        |
| Pyocomon            | Wind Guardians                           |
| Sakuttomon          | Metal Empire (game classification)       |
| Shaomon             | Nature Spirits (game classification)     |
| Tanemon             | Jungle Troopers (game classification)    |
| Tokomon             | Virus Busters                            |
| Tsumemon            | Nightmare Soldiers (game classification) |
| Tunomon             | Nature Spirits (game classification)     |
| Upamon              | Deep Savers                              |
| Wanyamon            | Nature Spirits                           |
| Yarmon              | Nightmare Soldiers (game classification) |

Referências: perfis individuais da [Wikimon](https://wikimon.net/Field), incluindo [Chicomon](https://wikimon.net/Chicomon), [Gigimon](https://wikimon.net/Gigimon), [Hopmon](https://wikimon.net/Hopmon), [Koromon](https://wikimon.net/Koromon), [Mochimon](https://wikimon.net/Mochimon), [Nyaromon](https://wikimon.net/Nyaromon), [Poromon](https://wikimon.net/Poromon), [Pukamon](https://wikimon.net/Pukamon), [Pyocomon](https://wikimon.net/Pyocomon), [Tokomon](https://wikimon.net/Tokomon), [Upamon](https://wikimon.net/Upamon) e [Wanyamon](https://wikimon.net/Wanyamon).


Additional Rookie import reference: [Liollmon](https://wikimon.net/Liollmon).


Additional Rookie import reference: [Hagurumon](https://wikimon.net/Hagurumon).


Additional Rookie import reference: [Loogamon](https://wikimon.net/Loogamon).


Additional Rookie import reference: [Angoramon](https://wikimon.net/Angoramon).


Additional Rookie import reference: [Pulsemon](https://wikimon.net/Pulsemon).


Additional Rookie import reference: [Kamemon](https://wikimon.net/Kamemon).


Additional Rookie import reference: [Herissmon](https://wikimon.net/Herissmon).


Additional Rookie import reference: [Jellymon](https://wikimon.net/Jellymon).


Additional Rookie import reference: [Ludomon](https://wikimon.net/Ludomon).


Additional Rookie import reference: [Labramon](https://wikimon.net/Labramon).


Additional Rookie import reference: [Impmon](https://wikimon.net/Impmon).
