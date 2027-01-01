import type { DigimonAttack } from './DigimonAttack.Type'

export type DigimonReferenceAttack = Pick<
  DigimonAttack,
  'element' | 'damage' | 'cooldown'
>
