import type { DigimonElement } from './DigimonElement.type'

export type DigimonAttackId =
  | 'charge'
  | 'sharp-claws'
  | 'baby-flame'
  | 'dash-metal'
  | 'metal-cannon'
  | 'wild-scratch'
  | 'fireball'
  | 'bunbun-punch'
  | 'v-mon-head'
  | 'petit-twister'
  | 'blazing-ice'
  | 'blazing-fire'
  | 'beak-pecker'
  | 'feather-slash'
  | 'scratch-beat'
  | 'rolling-stone'
  | 'air-shot'
  | 'hane-binta'
  | 'puppy-howling'
  | 'petit-punch'
  | 'silk-thread'
  | 'nebaneba-net'
  | 'kohenkyo'
  | 'koyosetsu'
  | 'crack-bite'
  | 'beat-knuckle'
  | 'san-no-awa-fast'
  | 'san-no-awa-charged'
  | 'metal-drop'
  | 'dokutogetoge'
  | 'tackle-fast'
  | 'tackle-charged'
  | 'hop-attack'
  | 'double-bobble'
  | 'hot-bite'
  | 'hop-hip'
  | 'awa'
  | 'poyoyon-tackle'
  | 'pinecone'
  | 'shinshukusei-no-aru-awa'
  | 'fox-tail'
  | 'sesshouseki'
  | 'pororo-breeze'
  | 'kuuki-no-awa'
  | 'shabon-no-awa'
  | 'shabon-flower'
  | 'nenchakusei-no-awa'
  | 'kamitsuki'
  | 'smile-fang'
  | 'shock-shout'
  | 'paint-splash'
  | 'rolling-black'
  | 'tummo'
  | 'nail-scratch'
  | 'chisana-kaendan'
  | 'doku-no-awa'
  | 'moonlight-bubble'
  | 'metal-straw'
  | 'shippo-binta'
  | 'birdy-head'
  | 'petit-holy-flare'
  | 'foam-shower'
  | 'howling-hertz'
  | 'puppy-spark'
  | 'mikkomi'
  | 'minimal-flash'
  | 'chikuchiku-rolling'
  | 'zone-pachipachi'
  | 'sakusaku'

export type DigimonAttackType = 'fast' | 'charged'

export type DigimonAttack = {
  id: DigimonAttackId
  name: string
  type: DigimonAttackType
  element: DigimonElement
  damage: number
  cooldown: number
}

export type DigimonAttackSelection = {
  fastAttack: DigimonAttack
  chargedAttack: DigimonAttack
}
