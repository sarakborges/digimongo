import type { DigimonElement } from './DigimonElement.type'

export type DigimonAttackId =
  | 'charge'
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
