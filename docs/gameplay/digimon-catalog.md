# Digimon Catalog

The canonical species name is the Japanese reference romanization used by the Digimon Reference Book. The `name` field is the canonical display name and `japaneseName` preserves the original Japanese spelling. Do not replace canonical IDs or names with dub-localized variants.

## Species records and Digital Encyclopedia

Every species has one canonical, directly typed TypeScript record under `src/GameData/Catalogs/digimons/<id>.ts`. Each record stores its Japanese name, stage, Fields, `attackIds`, base stats, full description, Wikimon reference URL, and capture settings. The files in `src/GameData/Catalogs/digimons` contain the species data and its `DigimonSpecies` type contract directly. Species records contain `attackIds` for combat and may include `referenceAttacks` as display-only names. Combat move names, types, elements, damage, and cooldowns live once in `src/GameData/Catalogs/attacks.ts`; reference-only move metadata lives in `src/GameData/Catalogs/reference-attacks.ts`. Resolve combat moves through `getDigimonAttacks` and reference moves through `getDigimonReferenceAttacks` rather than copying attack definitions into species data. The backend reads these TypeScript catalog modules during its build and generates its runtime JSON data; the game does not request static catalog metadata at runtime.

The Digital Encyclopedia is accessible from the main menu. Its species list supports searching by name, Japanese name, stage, attribute, and Field. Selecting a species displays its artwork, canonical name, stage, attribute, Fields, description, base stats, and the attacks referenced by its `attackIds`. Do not display a numeric list index, Japanese name, species ID, reference link, or capture profile on the Encyclopedia detail screen. Keep the screen data-driven: update species data in the species record and attack data in the central attack registry.

The catalogue contains 38 In-Training species, 38 primary Rookie species and catalogued Champion-stage forms. All forms use the same directly typed TypeScript catalog structure. The wild and nest pools explicitly include the 76 wild-eligible In-Training and Rookie species; evolution-only forms are not included by default.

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
- **V-mon → Fladramon:** Champion-stage evolution through the Digimental of Courage. Fladramon is catalogued as a Champion-stage form and remains outside the natural wild and nest spawn pools.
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

- **Bibimon → Pulsemon:** the direct evolution listed for the Vital Bracelet Digital Monster and Vital Bracelet BE, and in the Digimon Seekers partner profile for Leon Alexander. The Digimon Fandom profile does not list a family for Bibimon; its `fields` array is empty.

- **Chappumon (Chapmon) → Kamemon:** a direct evolution listed in the Digivice iC 20X route; Kamemon's profile lists Data, Deep Savers, Pointer Arrow, and 'met Tackle.

- **Pusurimon → Herissmon:** the evolved form stated in the V-Jump reference; the profile lists Data, Lightning Fur, and Kenzan Dive. The Digimon Fandom profile does not list a family for Pusurimon; its `fields` array is empty.

- **Puyoyomon → Jellymon:** an evolution listed in the Vital Bracelet Digital Monster and Vital Bracelet BE, and shown in the EX12-023 card. Jellymon's profile confirms Data, Deep Savers, Bibi Thunder, and Volt Knuckle.

- **Sakuttomon → Ludomon:** the direct route listed in Wikimon's Virtual Pet and Digimon Card Game evolution references. The profile confirms Data and Wall Rake; The Digimon Fandom profile does not list a family for Ludomon; its `fields` array is empty.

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

The shared Field catalog is defined in `src/GameData/Catalogs/fields.ts`. It contains exactly these nine supported Fields: Dark Area (DA), Dragon's Roar (DR), Deep Savers (DS), Jungle Troopers (JT), Metal Empire (ME), Nightmare Soldiers (NSO), Nature Spirits (NSP), Virus Busters (VB) and Wind Guardians (WG). Species records and Field Codes must use only these canonical names. Field images remain in `public/fields` and use the matching lowercase Field ID as their filename.

Each supported Field has one corresponding Digitama definition in `src/GameData/Catalogs/digitamas.ts`. New Digitamas store that definition's ID in `digitamaId`; older Digitamas without a Field-specific ID remain readable.

Os Fields são sincronizados com as categorias de família listadas nos perfis do Digimon Fandom. Quando não há categoria de família, use `fields: []`; essas espécies continuam elegíveis para spawns selvagens e nests, mas não podem sair de Digitamas vinculados a Fields.

Cada Digitama possui `hatchingChance`, uma lista de `{ speciesId, weight }`. Ela é derivada do pool `wild-common`: inclui somente espécies que listam oficialmente o Field daquele Digitama e copia exatamente o peso de spawn da espécie. Espécies com vários Fields podem aparecer em vários Digitamas. Espécies sem Field oficial não aparecem em nenhum `hatchingChance`. Os pesos são relativos e são normalizados dentro do Digitama durante a seleção.

A distribuição uniforme de obtenção dos nove tipos de Digitama é independente das chances de eclosão.

## Base-stat balance

Os atributos são valores de gameplay, não estatísticas oficiais da franquia. O catálogo mantém a identidade relativa de Attack, Defense e Stamina de cada espécie, mas usa escalas distintas por estágio:

- **In-Training:** cada atributo original multiplicado por 2,4 e arredondado para o inteiro mais próximo.
- **Rookie:** cada atributo original multiplicado por 2,8 e arredondado para o inteiro mais próximo.

A fórmula de CP permanece inalterada. A simulação percorreu todos os 4.096 conjuntos de IVs possíveis (0–15 em cada atributo), todos os níveis de 1 a 50 em passos de 0,5 e todas as espécies: nenhum treino In-Training ou Rookie resultou em CP igual ou menor que o anterior. O pior incremento de In-Training foi +1 CP por treino; o pior incremento de Rookie foi +8 CP. Com nível e IVs idênticos, o CP dos Rookies ficou pelo menos 1,8 vez acima do CP de suas formas prévias.

A escala afeta CP e HP derivados de todas as instâncias existentes dessas espécies. O CP não é persistido: ele é recalculado a partir dos novos atributos-base.

### Base stats de In-Training

| Species      | Attack | Defense | Stamina |
| ------------ | -----: | ------: | ------: |
| Baumon       |     94 |     101 |     137 |
| Bibimon      |    101 |      89 |     132 |
| Bosamon      |     89 |     108 |     139 |
| Budmon       |     91 |      96 |     139 |
| Chappumon    |     86 |     108 |     144 |
| Chibimon     |     72 |      91 |     132 |
| Chicchimon   |     91 |      96 |     139 |
| Chocomon     |     53 |     103 |     142 |
| Dorimon      |     96 |      91 |     134 |
| Furafimon    |    101 |      86 |     130 |
| Furimon      |     96 |     103 |     127 |
| Gigimon      |    101 |      82 |     132 |
| Gummymon     |     82 |      84 |     144 |
| Hopmon       |     72 |     120 |     134 |
| Kapurimon    |    101 |     110 |     120 |
| Koromon      |     67 |      91 |     134 |
| Kyokyomon    |    101 |      96 |     130 |
| Minomon      |     53 |     132 |     130 |
| Mochimon     |     72 |     115 |     142 |
| Munmon       |     86 |     101 |     139 |
| Nyaromon     |     62 |      91 |     134 |
| Pagumon      |     94 |      91 |     132 |
| Pokomon      |     86 |      84 |     134 |
| Poromon      |     58 |      94 |     137 |
| Puchimeramon |    106 |      86 |     125 |
| Pukamon      |     77 |      86 |     142 |
| Pusurimon    |    103 |      96 |     127 |
| Puyoyomon    |     89 |     103 |     142 |
| Pyocomon     |     58 |      91 |     139 |
| Sakuttomon   |    110 |      94 |     125 |
| Shaomon      |     96 |     101 |     125 |
| Tanemon      |     53 |     122 |     134 |
| Tokomon      |     91 |      74 |     127 |
| Tsumemon     |    101 |      91 |     130 |
| Tunomon      |     62 |      96 |     130 |
| Upamon       |     62 |      91 |     134 |
| Wanyamon     |     91 |      82 |     134 |
| Yarmon       |     72 |      86 |     132 |

Os atributos continuam preservando as tendências individuais de cada espécie. Atributos e CP do jogo são regras de balanceamento próprias do Digimon GO.

## Reference attack metadata

`referenceAttacks` preserves the move names listed in each species reference profile. These moves display element, damage, and cooldown from the reference-attack metadata catalog. Existing combat moves reuse their values from `attacks.ts`; additional reference-only moves use the Digimon GO balancing scale. Element assignments follow explicit technique cues where available and use `Null` for physical or ambiguous techniques. Damage and cooldown values are gameplay tuning, not official franchise statistics.

## Spawn distribution

O pool natural `wild-common` contém as 76 espécies elegíveis a spawn: 38 In-Training e 38 Rookies. Fladramon e outras formas disponíveis somente por evolução podem constar no catálogo sem integrar esse pool. Os pesos são relativos, não porcentagens:

- In-Training mantêm os pesos anteriores: 4 para Dorimon, Koromon, Tokomon, Nyaromon, Chibimon, Poromon e Upamon; 2 para Tunomon, Pyocomon, Mochimon, Tanemon, Pukamon, Gigimon, Gummymon, Minomon, Wanyamon e Budmon; 1 para as demais espécies In-Training.
- Todos os Rookies começam com peso 1. A inclusão de Rookies no pool não altera os pesos das espécies In-Training.

O pool `nest-common` contém as mesmas 76 espécies elegíveis a spawn, em qualquer estágio entre In-Training e Rookie, e replica os pesos de `wild-common`. A espécie residente de cada nest continua recebendo 25% de chance dentro do nest; os 75% restantes são resolvidos pelo pool natural sem duplicar a residente. Assim, nests podem selecionar tanto In-Training quanto Rookie e preservam a mesma distribuição-base de raridade do mundo selvagem.

Cada Digitama lista as espécies com a família correspondente. Para In-Training, os pesos vêm de `wild-common`; para Rookies, o peso inicial é 1. Consulte a seção de Fields abaixo para espécies sem Fields oficiais.

## Artwork

The `image` property is optional. When a species has no dedicated image, or its image fails to load, the shared `DigimonArtwork` component uses `public/digimons/fallback.png`. Capture, collection, and details screens share this component.

## Sources

Every species file links directly to its reference page through `referenceUrl`.
Additional references for the imported species: [Agumon](https://wikimon.net/Agumon), [DORUmon](https://wikimon.net/DORUmon), [Guilmon](https://wikimon.net/Guilmon), [V-mon](https://wikimon.net/V-mon), [Lopmon](https://wikimon.net/Lopmon), [Terriermon](https://wikimon.net/Terriermon), [Hawkmon](https://wikimon.net/Hawkmon), [Armadimon](https://wikimon.net/Armadimon), [Patamon](https://wikimon.net/Patamon), [Plotmon](https://wikimon.net/Plotmon), [Wormmon](https://wikimon.net/Wormmon), [Renamon](https://wikimon.net/Renamon), [Monodramon](https://wikimon.net/Monodramon), [Gaomon](https://wikimon.net/Gaomon), [Lalamon](https://wikimon.net/Lalamon), [Gabumon](https://wikimon.net/Gabumon), [Palmon](https://wikimon.net/Palmon), [Gomamon](https://wikimon.net/Gomamon), [Piyomon](https://wikimon.net/Piyomon), [Tentomon](https://wikimon.net/Tentomon), [Keramon](https://wikimon.net/Keramon), [Gazimon](https://wikimon.net/Gazimon), [Candmon](https://wikimon.net/Candmon), [Lunamon](https://wikimon.net/Lunamon), [Ryudamon](https://wikimon.net/Ryudamon), [Pteromon](https://wikimon.net/Pteromon), [Falcomon (2006 Anime Version)](https://wikimon.net/Falcomon_%282006_Anime_Version%29), [Xiaomon](https://wikimon.net/Xiaomon), [Tsumemon](https://wikimon.net/Tsumemon), [Peti Meramon](https://wikimon.net/Peti_Meramon), [Pagumon](https://wikimon.net/Pagumon), [Moonmon](https://wikimon.net/Moonmon), [Kyokyomon](https://wikimon.net/Kyokyomon), [Frimon](https://wikimon.net/Frimon), [Fluffymon](https://wikimon.net/Fluffymon), [Chicchimon](https://wikimon.net/Chicchimon), [Chapmon](https://wikimon.net/Chapmon), [Caprimon](https://wikimon.net/Caprimon), [Bowmon](https://wikimon.net/Bowmon), [Bosamon](https://wikimon.net/Bosamon), [Bibimon](https://wikimon.net/Bibimon), [Pusurimon](https://wikimon.net/Pusurimon), [Puyoyomon](https://wikimon.net/Puyoyomon) and [Sakuttomon](https://wikimon.net/Sakuttomon), [Fladramon](https://wikimon.net/Fladramon).

- [Baby II / In-Training stage](https://wikimon.net/Baby_II)
- [Digimon Adventure 02](https://wikimon.net/Digimon_Adventure_02)
- [Digimon Tamers](https://wikimon.net/Digimon_Tamers)
- [Digimon Savers](https://wikimon.net/Digimon_Savers)
- [Digimon Fields](https://wikimon.net/Field)

## Fields definidos por espécie

Os Fields abaixo seguem as categorias de família exibidas nos perfis de espécie do [Digimon Fandom](https://digimon.fandom.com/wiki/Agumon). Foram preservadas todas as famílias listadas para cada espécie, inclusive múltiplas famílias. Quando o perfil não possui categoria de família, `fields` fica vazio; não inferimos classificação pela aparência, atributo ou estágio.

A categoria `Unknown family` do Fandom não foi importada: ela é uma classificação residual e não corresponde a um dos nove Fields/ecossistemas cadastrados no jogo. Os nove Fields suportados permanecem os definidos em `fields.ts`.

### In-Training

| Species      | Digimon Fandom Fields            |
| ------------ | -------------------------------- |
| Baumon       | —                                |
| Bibimon      | —                                |
| Bosamon      | —                                |
| Budmon       | Jungle Troopers                  |
| Chappumon    | —                                |
| Chibimon     | —                                |
| Chicchimon   | Virus Busters, Wind Guardians    |
| Chocomon     | Virus Busters                    |
| Dorimon      | Nature Spirits                   |
| Furafimon    | —                                |
| Furimon      | —                                |
| Gigimon      | Dragon's Roar                    |
| Gummymon     | Nature Spirits, Virus Busters    |
| Hopmon       | Metal Empire                     |
| Kapurimon    | Metal Empire, Nightmare Soldiers |
| Koromon      | Dragon's Roar, Virus Busters     |
| Kyokyomon    | —                                |
| Minomon      | Jungle Troopers                  |
| Mochimon     | Metal Empire, Nature Spirits     |
| Munmon       | —                                |
| Nyaromon     | Nature Spirits, Virus Busters    |
| Pagumon      | Nightmare Soldiers               |
| Pokomon      | —                                |
| Poromon      | Wind Guardians                   |
| Puchimeramon | —                                |
| Pukamon      | Deep Savers                      |
| Pusurimon    | —                                |
| Puyoyomon    | —                                |
| Pyocomon     | Jungle Troopers, Wind Guardians  |
| Sakuttomon   | —                                |
| Shaomon      | —                                |
| Tanemon      | Jungle Troopers                  |
| Tokomon      | Virus Busters, Wind Guardians    |
| Tsumemon     | Nightmare Soldiers               |
| Tunomon      | Nature Spirits                   |
| Upamon       | Deep Savers                      |
| Wanyamon     | Nature Spirits                   |
| Yarmon       | —                                |

### Rookie

| Species    | Digimon Fandom Fields                                                         |
| ---------- | ----------------------------------------------------------------------------- |
| Agumon     | Dragon's Roar, Metal Empire, Nature Spirits, Virus Busters                    |
| Angoramon  | Nature Spirits                                                                |
| Armadimon  | Deep Savers, Nature Spirits                                                   |
| Candmon    | Nightmare Soldiers                                                            |
| DORUmon    | Dragon's Roar, Nature Spirits, Virus Busters                                  |
| Falcomon   | Wind Guardians                                                                |
| Gabumon    | Metal Empire, Nature Spirits, Virus Busters                                   |
| Gaomon     | Nature Spirits                                                                |
| Gazimon    | Nature Spirits, Nightmare Soldiers                                            |
| Gomamon    | Deep Savers, Nature Spirits                                                   |
| Guilmon    | Deep Savers, Dragon's Roar, Metal Empire, Nature Spirits, Virus Busters       |
| Hagurumon  | Metal Empire                                                                  |
| Hawkmon    | Wind Guardians                                                                |
| Herissmon  | —                                                                             |
| Impmon     | Nightmare Soldiers                                                            |
| Jellymon   | Deep Savers                                                                   |
| Kamemon    | Deep Savers                                                                   |
| Keramon    | Dark Area, Nightmare Soldiers                                                 |
| Labramon   | Nature Spirits, Nightmare Soldiers                                            |
| Lalamon    | Jungle Troopers, Nature Spirits, Wind Guardians                               |
| Liollmon   | Nature Spirits                                                                |
| Loogamon   | Nightmare Soldiers                                                            |
| Lopmon     | Nature Spirits                                                                |
| Ludomon    | —                                                                             |
| Lunamon    | Deep Savers, Nature Spirits, Nightmare Soldiers                               |
| Monodramon | Dragon's Roar, Metal Empire, Nature Spirits                                   |
| Palmon     | Jungle Troopers, Nature Spirits, Wind Guardians                               |
| Patamon    | Dragon's Roar, Jungle Troopers, Nature Spirits, Virus Busters, Wind Guardians |
| Piyomon    | Jungle Troopers, Nature Spirits, Wind Guardians                               |
| Plotmon    | Nature Spirits, Virus Busters                                                 |
| Pteromon   | Wind Guardians                                                                |
| Pulsemon   | —                                                                             |
| Renamon    | Nature Spirits, Nightmare Soldiers, Virus Busters                             |
| Ryudamon   | Dragon's Roar, Nature Spirits                                                 |
| Tentomon   | Jungle Troopers, Metal Empire, Nature Spirits                                 |
| Terriermon | Metal Empire, Nature Spirits, Virus Busters, Wind Guardians                   |
| V-mon      | Dragon's Roar, Metal Empire, Nature Spirits, Virus Busters                    |
| Wormmon    | Dragon's Roar, Jungle Troopers, Nature Spirits, Nightmare Soldiers            |

Referência de taxonomia: categorias de família nos perfis individuais do [Digimon Fandom](https://digimon.fandom.com/wiki/Category:Digimon_species).
