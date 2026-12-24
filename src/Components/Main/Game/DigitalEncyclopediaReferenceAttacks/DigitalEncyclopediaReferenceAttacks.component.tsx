import { DigimonAttacksTable } from '../DigimonAttacksTable'
import type { DigitalEncyclopediaReferenceAttacksProps } from './DigitalEncyclopediaReferenceAttacks.type'

import { getDigimonReferenceAttacks } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

export function DigitalEncyclopediaReferenceAttacks({
  attacks
}: DigitalEncyclopediaReferenceAttacksProps) {
  const referenceAttacks = getDigimonReferenceAttacks(attacks)
  const rows = referenceAttacks.map((attack) => ({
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
    <DigimonAttacksTable
      ariaLabel={getTexts('DIGIMON_ATTACKS_LABEL')}
      title={getTexts('DIGIMON_ATTACKS_LABEL')}
      rows={rows}
      variant="reference"
      scrollable
    />
  )
}
