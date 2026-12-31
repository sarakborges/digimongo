import type { DigimonAttack, DigimonElement } from '../../../Types'

const DIGIMON_ELEMENTS: DigimonElement[] = [
  'Fire',
  'Water',
  'Plant',
  'Ice',
  'Electricity',
  'Earth',
  'Steel',
  'Wind',
  'Light',
  'Dark',
  'Null'
]

export function isDigimonAttack(value: unknown): value is DigimonAttack {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const attack = value as Record<string, unknown>

  return (
    typeof attack.id === 'string' &&
    typeof attack.name === 'string' &&
    (attack.type === 'fast' || attack.type === 'charged') &&
    typeof attack.element === 'string' &&
    DIGIMON_ELEMENTS.includes(attack.element as DigimonElement) &&
    typeof attack.damage === 'number' &&
    Number.isFinite(attack.damage) &&
    attack.damage >= 0 &&
    typeof attack.cooldown === 'number' &&
    Number.isFinite(attack.cooldown) &&
    attack.cooldown > 0
  )
}
