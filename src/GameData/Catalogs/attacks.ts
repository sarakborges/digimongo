import type { DigimonAttack, DigimonAttackId } from '../../Types'

// prettier-ignore
export const DIGIMON_ATTACKS = {
  "charge": {
    "id": "charge",
    "name": "Charge",
    "type": "fast",
    "element": "Null",
    "damage": 5,
    "cooldown": 1.5
  },
  "san-no-awa-fast": {
    "id": "san-no-awa-fast",
    "name": "San no Awa",
    "type": "fast",
    "element": "Water",
    "damage": 5,
    "cooldown": 1.8
  },
  "san-no-awa-charged": {
    "id": "san-no-awa-charged",
    "name": "San no Awa",
    "type": "charged",
    "element": "Water",
    "damage": 28,
    "cooldown": 7.5
  },
  "metal-drop": {
    "id": "metal-drop",
    "name": "Metal Drop",
    "type": "charged",
    "element": "Steel",
    "damage": 60,
    "cooldown": 12
  },
  "dokutogetoge": {
    "id": "dokutogetoge",
    "name": "Dokutogetoge",
    "type": "charged",
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "tackle-fast": {
    "id": "tackle-fast",
    "name": "Tackle",
    "type": "fast",
    "element": "Null",
    "damage": 5,
    "cooldown": 1.6
  },
  "tackle-charged": {
    "id": "tackle-charged",
    "name": "Tackle",
    "type": "charged",
    "element": "Null",
    "damage": 30,
    "cooldown": 7
  },
  "hop-attack": {
    "id": "hop-attack",
    "name": "Hop Attack",
    "type": "charged",
    "element": "Null",
    "damage": 30,
    "cooldown": 7.5
  },
  "double-bobble": {
    "id": "double-bobble",
    "name": "Double Bobble",
    "type": "charged",
    "element": "Water",
    "damage": 32,
    "cooldown": 7.5
  },
  "hot-bite": {
    "id": "hot-bite",
    "name": "Hot Bite",
    "type": "charged",
    "element": "Fire",
    "damage": 35,
    "cooldown": 8
  },
  "hop-hip": {
    "id": "hop-hip",
    "name": "Hop Hip",
    "type": "charged",
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "awa": {
    "id": "awa",
    "name": "Awa",
    "type": "fast",
    "element": "Water",
    "damage": 5,
    "cooldown": 1.8
  },
  "poyoyon-tackle": {
    "id": "poyoyon-tackle",
    "name": "Poyoyon Tackle",
    "type": "charged",
    "element": "Null",
    "damage": 34,
    "cooldown": 8
  },
  "pinecone": {
    "id": "pinecone",
    "name": "Pinecone",
    "type": "charged",
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "shinshukusei-no-aru-awa": {
    "id": "shinshukusei-no-aru-awa",
    "name": "Shinshukusei no aru Awa",
    "type": "charged",
    "element": "Water",
    "damage": 34,
    "cooldown": 8
  },
  "fox-tail": {
    "id": "fox-tail",
    "name": "Fox Tail",
    "type": "charged",
    "element": "Null",
    "damage": 34,
    "cooldown": 8
  },
  "sesshouseki": {
    "id": "sesshouseki",
    "name": "Sesshouseki",
    "type": "charged",
    "element": "Dark",
    "damage": 35,
    "cooldown": 8.5
  },
  "pororo-breeze": {
    "id": "pororo-breeze",
    "name": "Pororo Breeze",
    "type": "charged",
    "element": "Wind",
    "damage": 31,
    "cooldown": 7.5
  },
  "kuuki-no-awa": {
    "id": "kuuki-no-awa",
    "name": "Kuuki no Awa",
    "type": "charged",
    "element": "Water",
    "damage": 26,
    "cooldown": 6.5
  },
  "shabon-no-awa": {
    "id": "shabon-no-awa",
    "name": "Shabon no Awa",
    "type": "charged",
    "element": "Water",
    "damage": 30,
    "cooldown": 7.5
  },
  "shabon-flower": {
    "id": "shabon-flower",
    "name": "Shabon Flower",
    "type": "charged",
    "element": "Water",
    "damage": 32,
    "cooldown": 7
  },
  "nenchakusei-no-awa": {
    "id": "nenchakusei-no-awa",
    "name": "Nenchakusei no Awa",
    "type": "charged",
    "element": "Water",
    "damage": 28,
    "cooldown": 7.5
  },
  "kamitsuki": {
    "id": "kamitsuki",
    "name": "Kamitsuki",
    "type": "fast",
    "element": "Null",
    "damage": 7,
    "cooldown": 1.5
  },
  "smile-fang": {
    "id": "smile-fang",
    "name": "Smile Fang",
    "type": "charged",
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "shock-shout": {
    "id": "shock-shout",
    "name": "Shock Shout",
    "type": "charged",
    "element": "Electricity",
    "damage": 32,
    "cooldown": 8
  },
  "paint-splash": {
    "id": "paint-splash",
    "name": "Paint Splash",
    "type": "fast",
    "element": "Dark",
    "damage": 6,
    "cooldown": 1.8
  },
  "rolling-black": {
    "id": "rolling-black",
    "name": "Rolling Black",
    "type": "charged",
    "element": "Dark",
    "damage": 32,
    "cooldown": 7.5
  },
  "tummo": {
    "id": "tummo",
    "name": "Tummo",
    "type": "charged",
    "element": "Null",
    "damage": 34,
    "cooldown": 8
  },
  "nail-scratch": {
    "id": "nail-scratch",
    "name": "Nail Scratch",
    "type": "charged",
    "element": "Dark",
    "damage": 34,
    "cooldown": 8
  },
  "chisana-kaendan": {
    "id": "chisana-kaendan",
    "name": "Chisana Kaendan",
    "type": "charged",
    "element": "Fire",
    "damage": 36,
    "cooldown": 8.5
  },
  "doku-no-awa": {
    "id": "doku-no-awa",
    "name": "Doku no Awa",
    "type": "charged",
    "element": "Plant",
    "damage": 32,
    "cooldown": 8
  },
  "moonlight-bubble": {
    "id": "moonlight-bubble",
    "name": "Moonlight Bubble",
    "type": "charged",
    "element": "Water",
    "damage": 33,
    "cooldown": 8
  },
  "metal-straw": {
    "id": "metal-straw",
    "name": "Metal Straw",
    "type": "charged",
    "element": "Steel",
    "damage": 33,
    "cooldown": 8
  },
  "shippo-binta": {
    "id": "shippo-binta",
    "name": "Shippo Binta",
    "type": "charged",
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "birdy-head": {
    "id": "birdy-head",
    "name": "Birdy Head",
    "type": "charged",
    "element": "Wind",
    "damage": 34,
    "cooldown": 8
  },
  "petit-holy-flare": {
    "id": "petit-holy-flare",
    "name": "Petit Holy Flare",
    "type": "charged",
    "element": "Null",
    "damage": 36,
    "cooldown": 8
  },
  "foam-shower": {
    "id": "foam-shower",
    "name": "Foam Shower",
    "type": "charged",
    "element": "Water",
    "damage": 31,
    "cooldown": 7.5
  },
  "howling-hertz": {
    "id": "howling-hertz",
    "name": "Howling Hertz",
    "type": "charged",
    "element": "Electricity",
    "damage": 35,
    "cooldown": 8
  },
  "puppy-spark": {
    "id": "puppy-spark",
    "name": "Puppy Spark",
    "type": "charged",
    "element": "Electricity",
    "damage": 33,
    "cooldown": 8
  },
  "mikkomi": {
    "id": "mikkomi",
    "name": "Mikkomi",
    "type": "charged",
    "element": "Null",
    "damage": 31,
    "cooldown": 7.5
  },
  "minimal-flash": {
    "id": "minimal-flash",
    "name": "Minimal Flash",
    "type": "charged",
    "element": "Electricity",
    "damage": 34,
    "cooldown": 8
  },
  "chikuchiku-rolling": {
    "id": "chikuchiku-rolling",
    "name": "Chikuchiku Rolling",
    "type": "charged",
    "element": "Null",
    "damage": 36,
    "cooldown": 8.5
  },
  "zone-pachipachi": {
    "id": "zone-pachipachi",
    "name": "Zone Pachipachi",
    "type": "charged",
    "element": "Electricity",
    "damage": 34,
    "cooldown": 8
  },
  "sakusaku": {
    "id": "sakusaku",
    "name": "Sakusaku",
    "type": "charged",
    "element": "Steel",
    "damage": 35,
    "cooldown": 8
  },
  "sharp-claws": {
    "id": "sharp-claws",
    "name": "Sharp Claws",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "baby-flame": {
    "id": "baby-flame",
    "name": "Baby Flame",
    "type": "charged",
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "dash-metal": {
    "id": "dash-metal",
    "name": "Dash Metal",
    "type": "fast",
    "element": "Steel",
    "damage": 8,
    "cooldown": 1.6
  },
  "metal-cannon": {
    "id": "metal-cannon",
    "name": "Metal Cannon",
    "type": "charged",
    "element": "Steel",
    "damage": 38,
    "cooldown": 8
  },
  "wild-scratch": {
    "id": "wild-scratch",
    "name": "Wild Scratch",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "fireball": {
    "id": "fireball",
    "name": "Fireball",
    "type": "charged",
    "element": "Fire",
    "damage": 40,
    "cooldown": 8.5
  },
  "bunbun-punch": {
    "id": "bunbun-punch",
    "name": "Bunbun Punch",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "v-mon-head": {
    "id": "v-mon-head",
    "name": "V-mon Head",
    "type": "charged",
    "element": "Null",
    "damage": 39,
    "cooldown": 8
  },
  "petit-twister": {
    "id": "petit-twister",
    "name": "Petit Twister",
    "type": "fast",
    "element": "Wind",
    "damage": 8,
    "cooldown": 1.5
  },
  "blazing-ice": {
    "id": "blazing-ice",
    "name": "Blazing Ice",
    "type": "charged",
    "element": "Ice",
    "damage": 39,
    "cooldown": 8
  },
  "blazing-fire": {
    "id": "blazing-fire",
    "name": "Blazing Fire",
    "type": "charged",
    "element": "Fire",
    "damage": 39,
    "cooldown": 8
  },
  "beak-pecker": {
    "id": "beak-pecker",
    "name": "Beak Pecker",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "feather-slash": {
    "id": "feather-slash",
    "name": "Feather Slash",
    "type": "charged",
    "element": "Wind",
    "damage": 39,
    "cooldown": 8
  },
  "scratch-beat": {
    "id": "scratch-beat",
    "name": "Scratch Beat",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "rolling-stone": {
    "id": "rolling-stone",
    "name": "Rolling Stone",
    "type": "charged",
    "element": "Earth",
    "damage": 40,
    "cooldown": 8.5
  },
  "air-shot": {
    "id": "air-shot",
    "name": "Air Shot",
    "type": "fast",
    "element": "Wind",
    "damage": 8,
    "cooldown": 1.5
  },
  "hane-binta": {
    "id": "hane-binta",
    "name": "Hane Binta",
    "type": "charged",
    "element": "Null",
    "damage": 38,
    "cooldown": 8
  },
  "puppy-howling": {
    "id": "puppy-howling",
    "name": "Puppy Howling",
    "type": "charged",
    "element": "Light",
    "damage": 39,
    "cooldown": 8
  },
  "petit-punch": {
    "id": "petit-punch",
    "name": "Petit Punch",
    "type": "fast",
    "element": "Null",
    "damage": 7,
    "cooldown": 1.5
  },
  "silk-thread": {
    "id": "silk-thread",
    "name": "Silk Thread",
    "type": "fast",
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "nebaneba-net": {
    "id": "nebaneba-net",
    "name": "Nebaneba Net",
    "type": "charged",
    "element": "Plant",
    "damage": 39,
    "cooldown": 8
  },
  "kohenkyo": {
    "id": "kohenkyo",
    "name": "Kohenkyo",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "koyosetsu": {
    "id": "koyosetsu",
    "name": "Koyosetsu",
    "type": "charged",
    "element": "Plant",
    "damage": 41,
    "cooldown": 8.5
  },
  "crack-bite": {
    "id": "crack-bite",
    "name": "Crack Bite",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "beat-knuckle": {
    "id": "beat-knuckle",
    "name": "Beat Knuckle",
    "type": "charged",
    "element": "Earth",
    "damage": 41,
    "cooldown": 8.5
  },
  "rolling-upper": {
    "id": "rolling-upper",
    "name": "Rolling Upper",
    "type": "fast",
    "element": "Earth",
    "damage": 8,
    "cooldown": 1.5
  },
  "double-backhand": {
    "id": "double-backhand",
    "name": "Double Backhand",
    "type": "charged",
    "element": "Wind",
    "damage": 39,
    "cooldown": 8
  },
  "gao-rush": {
    "id": "gao-rush",
    "name": "Gao Rush",
    "type": "fast",
    "element": "Null",
    "damage": 7,
    "cooldown": 1.4
  },
  "nuts-shoot": {
    "id": "nuts-shoot",
    "name": "Nuts Shoot",
    "type": "fast",
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "lala-screw": {
    "id": "lala-screw",
    "name": "Lala Screw",
    "type": "charged",
    "element": "Plant",
    "damage": 38,
    "cooldown": 8
  },
  "petit-fire": {
    "id": "petit-fire",
    "name": "Petit Fire",
    "type": "fast",
    "element": "Fire",
    "damage": 8,
    "cooldown": 1.5
  },
  "little-horn": {
    "id": "little-horn",
    "name": "Little Horn",
    "type": "charged",
    "element": "Null",
    "damage": 39,
    "cooldown": 8
  },
  "root-stretch": {
    "id": "root-stretch",
    "name": "Root Stretch",
    "type": "fast",
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "poison-ivy": {
    "id": "poison-ivy",
    "name": "Poison Ivy",
    "type": "charged",
    "element": "Plant",
    "damage": 39,
    "cooldown": 8
  },
  "surudoi-tsume": {
    "id": "surudoi-tsume",
    "name": "Surudoi Tsume",
    "type": "fast",
    "element": "Water",
    "damage": 7,
    "cooldown": 1.5
  },
  "marching-fishes": {
    "id": "marching-fishes",
    "name": "Marching Fishes",
    "type": "charged",
    "element": "Water",
    "damage": 40,
    "cooldown": 8
  },
  "ostri-kick": {
    "id": "ostri-kick",
    "name": "Ostri-Kick",
    "type": "fast",
    "element": "Wind",
    "damage": 8,
    "cooldown": 1.5
  },
  "magical-fire": {
    "id": "magical-fire",
    "name": "Magical Fire",
    "type": "charged",
    "element": "Fire",
    "damage": 40,
    "cooldown": 8
  },
  "petit-thunder": {
    "id": "petit-thunder",
    "name": "Petit Thunder",
    "type": "charged",
    "element": "Electricity",
    "damage": 39,
    "cooldown": 8
  },
  "dark-scratch": {
    "id": "dark-scratch",
    "name": "Dark Scratch",
    "type": "fast",
    "element": "Dark",
    "damage": 8,
    "cooldown": 1.5
  },
  "crazy-giggle": {
    "id": "crazy-giggle",
    "name": "Crazy Giggle",
    "type": "charged",
    "element": "Dark",
    "damage": 41,
    "cooldown": 8.5
  },
  "gazimon-claw": {
    "id": "gazimon-claw",
    "name": "Gazimon Claw",
    "type": "fast",
    "element": "Dark",
    "damage": 8,
    "cooldown": 1.5
  },
  "paralyze-breath": {
    "id": "paralyze-breath",
    "name": "Paralyze Breath",
    "type": "charged",
    "element": "Dark",
    "damage": 39,
    "cooldown": 8
  },
  "melt-wax": {
    "id": "melt-wax",
    "name": "Melt Wax",
    "type": "fast",
    "element": "Fire",
    "damage": 8,
    "cooldown": 1.5
  },
  "bonfire": {
    "id": "bonfire",
    "name": "Bonfire",
    "type": "charged",
    "element": "Fire",
    "damage": 39,
    "cooldown": 8
  },
  "luna-claw": {
    "id": "luna-claw",
    "name": "Luna Claw",
    "type": "fast",
    "element": "Dark",
    "damage": 8,
    "cooldown": 1.5
  },
  "tear-shoot": {
    "id": "tear-shoot",
    "name": "Tear Shoot",
    "type": "charged",
    "element": "Water",
    "damage": 39,
    "cooldown": 8
  },
  "kabutogaeshi": {
    "id": "kabutogaeshi",
    "name": "Kabutogaeshi",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "iaijin": {
    "id": "iaijin",
    "name": "Iaijin",
    "type": "charged",
    "element": "Steel",
    "damage": 41,
    "cooldown": 8
  },
  "wind-slicer": {
    "id": "wind-slicer",
    "name": "Wind Slicer",
    "type": "fast",
    "element": "Wind",
    "damage": 8,
    "cooldown": 1.5
  },
  "rumble-claw": {
    "id": "rumble-claw",
    "name": "Rumble Claw",
    "type": "charged",
    "element": "Wind",
    "damage": 40,
    "cooldown": 8
  },
  "scratch-smash": {
    "id": "scratch-smash",
    "name": "Scratch Smash",
    "type": "fast",
    "element": "Wind",
    "damage": 8,
    "cooldown": 1.5
  },
  "shuririnken": {
    "id": "shuririnken",
    "name": "Shuririnken",
    "type": "charged",
    "element": "Wind",
    "damage": 40,
    "cooldown": 8
  },
  "lio-claw": {
    "id": "lio-claw",
    "name": "Lio Claw",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "critical-bite": {
    "id": "critical-bite",
    "name": "Critical Bite",
    "type": "charged",
    "element": "Null",
    "damage": 40,
    "cooldown": 8
  },
  "command-input": {
    "id": "command-input",
    "name": "Command Input",
    "type": "fast",
    "element": "Null",
    "damage": 7,
    "cooldown": 1.5
  },
  "darkness-gear": {
    "id": "darkness-gear",
    "name": "Darkness Gear",
    "type": "charged",
    "element": "Dark",
    "damage": 40,
    "cooldown": 8
  },
  "double-lariat": {
    "id": "double-lariat",
    "name": "Double Lariat",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "petit-tornado": {
    "id": "petit-tornado",
    "name": "Petit Tornado",
    "type": "charged",
    "element": "Wind",
    "damage": 39,
    "cooldown": 8
  },
  "elec-rush": {
    "id": "elec-rush",
    "name": "Elec Rush",
    "type": "fast",
    "element": "Electricity",
    "damage": 8,
    "cooldown": 1.5
  },
  "petit-impulse": {
    "id": "petit-impulse",
    "name": "Petit Impulse",
    "type": "charged",
    "element": "Electricity",
    "damage": 39,
    "cooldown": 8
  },
  "met-tackle": {
    "id": "met-tackle",
    "name": "Met Tackle",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "pointer-arrow": {
    "id": "pointer-arrow",
    "name": "Pointer Arrow",
    "type": "charged",
    "element": "Water",
    "damage": 40,
    "cooldown": 8
  },
  "lightning-fur": {
    "id": "lightning-fur",
    "name": "Lightning Fur",
    "type": "fast",
    "element": "Electricity",
    "damage": 8,
    "cooldown": 1.5
  },
  "kenzan-dive": {
    "id": "kenzan-dive",
    "name": "Kenzan Dive",
    "type": "charged",
    "element": "Null",
    "damage": 40,
    "cooldown": 8
  },
  "bibi-thunder": {
    "id": "bibi-thunder",
    "name": "Bibi Thunder",
    "type": "fast",
    "element": "Electricity",
    "damage": 8,
    "cooldown": 1.5
  },
  "volt-knuckle": {
    "id": "volt-knuckle",
    "name": "Volt Knuckle",
    "type": "charged",
    "element": "Electricity",
    "damage": 40,
    "cooldown": 8
  },
  "wall-rake": {
    "id": "wall-rake",
    "name": "Wall Rake",
    "type": "charged",
    "element": "Steel",
    "damage": 40,
    "cooldown": 8
  },
  "cure-liqueur": {
    "id": "cure-liqueur",
    "name": "Cure Liqueur",
    "type": "fast",
    "element": "Light",
    "damage": 7,
    "cooldown": 1.5
  },
  "retriever-bark": {
    "id": "retriever-bark",
    "name": "Retriever-bark",
    "type": "charged",
    "element": "Null",
    "damage": 39,
    "cooldown": 8
  },
  "summon": {
    "id": "summon",
    "name": "Summon",
    "type": "fast",
    "element": "Fire",
    "damage": 8,
    "cooldown": 1.5
  },
  "night-of-fire": {
    "id": "night-of-fire",
    "name": "Night of Fire",
    "type": "charged",
    "element": "Dark",
    "damage": 41,
    "cooldown": 8.5
  },
  "howling-fire": {
    "id": "howling-fire",
    "name": "Howling Fire",
    "type": "charged",
    "element": "Fire",
    "damage": 40,
    "cooldown": 8.5
  },
  "spiral-bite": {
    "id": "spiral-bite",
    "name": "Spiral Bite",
    "type": "fast",
    "element": "Dark",
    "damage": 8,
    "cooldown": 1.5
  },
  "claw-express": {
    "id": "claw-express",
    "name": "Claw Express",
    "type": "fast",
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "knuckle-fire": {
    "id": "knuckle-fire",
    "name": "Knuckle Fire",
    "type": "charged",
    "element": "Fire",
    "damage": 40,
    "cooldown": 8
  },
  "fire-rocket": {
    "id": "fire-rocket",
    "name": "Fire Rocket",
    "type": "charged",
    "element": "Fire",
    "damage": 55,
    "cooldown": 10.5
  }
} satisfies Record<DigimonAttackId, DigimonAttack>

export default DIGIMON_ATTACKS
