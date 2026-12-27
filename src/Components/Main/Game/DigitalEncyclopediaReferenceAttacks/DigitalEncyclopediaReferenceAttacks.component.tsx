import { DigimonAttackTable } from '@/Components/Main/Game/DigimonAttackTable'
import type { DigitalEncyclopediaReferenceAttacksProps } from '@/Components/Main/Game/DigitalEncyclopediaReferenceAttacks/DigitalEncyclopediaReferenceAttacks.type'

import { getDigimonReferenceAttacks } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

export function DigitalEncyclopediaReferenceAttacks({
  attacks
}: DigitalEncyclopediaReferenceAttacksProps) {
  const rows = getDigimonReferenceAttacks(attacks).map((attack) => ({
    id: attack.name,
    name: attack.name,
    element: attack.element,
    damage: String(attack.damage),
    cooldown: getTexts('DIGIMON_ATTACK_COOLDOWN_VALUE', {
      '{{VALUE}}': String(attack.cooldown)
    }),
    ariaLabel: [
      attack.name,
      attack.element,
      getTexts('DIGIMON_ATTACK_DAMAGE', {
        '{{VALUE}}': String(attack.damage)
      }),
      getTexts('DIGIMON_ATTACK_COOLDOWN', {
        '{{VALUE}}': String(attack.cooldown)
      })
    ].join(', ')
  }))

  return (
    <DigimonAttackTable
      rows={rows}
      variant="reference"
      ariaLabel={getTexts('DIGIMON_ATTACKS_LABEL')}
      title={getTexts('DIGIMON_ATTACKS_LABEL')}
    />
  )
}
