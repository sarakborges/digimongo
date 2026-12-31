import type { DigimonAttack } from './DigimonAttack.type'

export type DigimonReferenceAttack = Pick<
  DigimonAttack,
  'element' | 'damage' | 'cooldown'
>
