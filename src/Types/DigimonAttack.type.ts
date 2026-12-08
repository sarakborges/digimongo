import type { DigimonElement } from './DigimonElement.type'

export type DigimonAttackType = 'fast' | 'charged'

export type DigimonAttack = {
  id: string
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
