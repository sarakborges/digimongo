import type { DigimonAttack } from '../../Types'

export type ReferenceAttackMetadata = Pick<
  DigimonAttack,
  'element' | 'damage' | 'cooldown'
>

// prettier-ignore
export const REFERENCE_ATTACKS = {
  "spitfire": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "crossfight": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "sharpnail": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "babyburner": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "triplebabyflame": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "battlehawk": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "kuchubabyflame": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "machjab": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "machjabcombo": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "dynamitekick": {
    "element": "Fire",
    "damage": 7,
    "cooldown": 1.5
  },
  "uppercut": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "agumondive": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "wildwhip": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "finalclaw": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "splashkick": {
    "element": "Water",
    "damage": 7,
    "cooldown": 1.5
  },
  "pyondump": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "rigidblock": {
    "element": "Null",
    "damage": 20,
    "cooldown": 6.5
  },
  "hyperdashmetal": {
    "element": "Steel",
    "damage": 38,
    "cooldown": 8
  },
  "metalshoot": {
    "element": "Steel",
    "damage": 38,
    "cooldown": 8
  },
  "dinotooth": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "uchitakeotoshi": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "fuujinnojutsu": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "falcorush": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "genwakunojutsu": {
    "element": "Dark",
    "damage": 36,
    "cooldown": 8
  },
  "hiddenknock": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "tsunokougeki": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "machinegunjab": {
    "element": "Steel",
    "damage": 7,
    "cooldown": 1.5
  },
  "drillhorn": {
    "element": "Steel",
    "damage": 7,
    "cooldown": 1.5
  },
  "drillhornspecial": {
    "element": "Steel",
    "damage": 38,
    "cooldown": 8
  },
  "crushnail": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "fireenbuken": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "hornattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "gabumonshot": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "beastattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "petitfirehook": {
    "element": "Fire",
    "damage": 7,
    "cooldown": 1.5
  },
  "skullcracker": {
    "element": "Dark",
    "damage": 36,
    "cooldown": 8
  },
  "bluecyclone": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "clawattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "upperclaw": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "wildecho": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "wildbark": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "wildhowling": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "pitfall": {
    "element": "Earth",
    "damage": 20,
    "cooldown": 6.5
  },
  "boobypit": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "sharpedge": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "surferdive": {
    "element": "Water",
    "damage": 7,
    "cooldown": 1.5
  },
  "tailslap": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "bubblebarrier": {
    "element": "Water",
    "damage": 20,
    "cooldown": 6.5
  },
  "slidingseal": {
    "element": "Null",
    "damage": 20,
    "cooldown": 6.5
  },
  "watershot": {
    "element": "Water",
    "damage": 34,
    "cooldown": 8
  },
  "watercurrentball": {
    "element": "Water",
    "damage": 34,
    "cooldown": 8
  },
  "watercurrentthrow": {
    "element": "Water",
    "damage": 34,
    "cooldown": 8
  },
  "giantwatercurrent": {
    "element": "Water",
    "damage": 34,
    "cooldown": 8
  },
  "giantwatercurrentstrike": {
    "element": "Water",
    "damage": 34,
    "cooldown": 8
  },
  "rockbreaker": {
    "element": "Earth",
    "damage": 38,
    "cooldown": 8.5
  },
  "kuchufireball": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "firerockbreaker": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "kiaitame": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "kurenaimaru": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "neckstretcher": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "thrust": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "firemitt": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "guilshot": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "whitewings": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "makikomi": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "haguruattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "crashdevice": {
    "element": "Ice",
    "damage": 39,
    "cooldown": 8
  },
  "tobnigonggyeog": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "loopthehawk": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "dashnightoffire": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "spiralkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "kouraguard": {
    "element": "Null",
    "damage": 20,
    "cooldown": 6.5
  },
  "kouraattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "foolout": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "singasong": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "nutsgun": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "nutsbazooka": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "nutsexplosion": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "doubletyphoon": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "kuchublazingice": {
    "element": "Ice",
    "damage": 39,
    "cooldown": 8
  },
  "loppunch": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "loprush": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "guruguruslap": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "lopballoon": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "dashtwister": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "lopearripple": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "plantshock": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "kusainioi": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "totemokusainioi": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "thornthrow": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "sleepspore": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "thornthrust": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "nioikougeki": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "poisonpowder": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "kuchuairshot": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "taiatari": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "patapatahover": {
    "element": "Wind",
    "damage": 20,
    "cooldown": 6.5
  },
  "airslam": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "thousandwing": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "sparkingairshot": {
    "element": "Electricity",
    "damage": 36,
    "cooldown": 8
  },
  "airgust": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "aeroslash": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "spinkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "glide": {
    "element": "Wind",
    "damage": 20,
    "cooldown": 6.5
  },
  "petittackle": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "taiataribomb": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "kuchutaiataribomb": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "geigekiairshot": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "piyorinattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "dashtsuibami": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "kataikuchibashi": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "tsuibamiattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "piyocchoball": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "charmingtweety": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "piyocchohurricane": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "spiralwing": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "kuchibashiattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "doublefire": {
    "element": "Fire",
    "damage": 38,
    "cooldown": 8.5
  },
  "happypaw": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "sledgedash": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "tohakken": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "shoda": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "sozan": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "kokaishu": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "kuchukoyosetsu": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "korenkyaku": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "teraburst": {
    "element": "Earth",
    "damage": 38,
    "cooldown": 8.5
  },
  "twicearm": {
    "element": "Ice",
    "damage": 39,
    "cooldown": 8
  },
  "rollingguard": {
    "element": "Null",
    "damage": 20,
    "cooldown": 6.5
  },
  "kataitsume": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "rhinospin": {
    "element": "Earth",
    "damage": 7,
    "cooldown": 1.5
  },
  "dynamospin": {
    "element": "Electricity",
    "damage": 7,
    "cooldown": 1.5
  },
  "shockjaw": {
    "element": "Electricity",
    "damage": 36,
    "cooldown": 8
  },
  "rollingwhip": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "stumblingattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "electricaldischarge": {
    "element": "Electricity",
    "damage": 36,
    "cooldown": 8
  },
  "clawrush": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "aerialclawrush": {
    "element": "Wind",
    "damage": 7,
    "cooldown": 1.5
  },
  "nanomachinebreak": {
    "element": "Steel",
    "damage": 38,
    "cooldown": 8
  },
  "kuchupetittwistershot": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "kuchupetittwister": {
    "element": "Wind",
    "damage": 36,
    "cooldown": 8
  },
  "terrierpunch": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "hoppingkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "zutsukikougeki": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "kuchuvmonhead": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "volleykick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "vmonpunch": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "victoryrush": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "vmonheaddrop": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "vmonknockout": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "vshot": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "vmonclusterhead": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "jab": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "handstandkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "roundhousekick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "repeatedstompingattack": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "repeatedkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "fullpowerkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "heelkick": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "kyokubunbunpunch": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "randomroll": {
    "element": "Null",
    "damage": 20,
    "cooldown": 6.5
  },
  "silkthreadattack": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "silkthreadgather": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  },
  "wormtail": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "wormwheel": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "wormscratch": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "wormhang": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "threadpunch": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "spinsting": {
    "element": "Null",
    "damage": 8,
    "cooldown": 1.5
  },
  "threadclumpdrop": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "spikedsmash": {
    "element": "Null",
    "damage": 32,
    "cooldown": 7.5
  },
  "wormdrillcrash": {
    "element": "Steel",
    "damage": 38,
    "cooldown": 8
  },
  "dynamicthreaduppercut": {
    "element": "Plant",
    "damage": 7,
    "cooldown": 1.5
  },
  "nebanebanetkai": {
    "element": "Plant",
    "damage": 34,
    "cooldown": 8
  }
} satisfies Record<string, ReferenceAttackMetadata>

export default REFERENCE_ATTACKS
