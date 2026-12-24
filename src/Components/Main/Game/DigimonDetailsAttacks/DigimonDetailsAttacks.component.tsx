import { DigimonAttacksTable } from '../DigimonAttacksTable'
import type { DigimonDetailsAttacksProps } from './DigimonDetailsAttacks.type'

import { getTexts } from '../../../../Helpers/Language'

export function DigimonDetailsAttacks({ attacks }: DigimonDetailsAttacksProps) {
  const rows = attacks.map(({ label, attack }) => {
    const unavailable = getTexts('DIGIMON_ATTACK_UNAVAILABLE')

    return {
      id: label,
      name: attack?.name ?? unavailable,
      element: attack?.element ?? '—',
      damage: attack ? String(attack.damage) : '—',
      cooldown: attack
        ? getTexts('DIGIMON_ATTACK_COOLDOWN_VALUE', {
            '{{VALUE}}': String(attack.cooldown)
          })
        : '—',
      ariaLabel: attack
        ? [
            label,
            attack.name,
            attack.element,
            getTexts('DIGIMON_ATTACK_DAMAGE', {
              '{{VALUE}}': String(attack.damage)
            }),
            getTexts('DIGIMON_ATTACK_COOLDOWN', {
              '{{VALUE}}': String(attack.cooldown)
            })
          ].join(', ')
        : label + ': ' + unavailable
    }
  })

  return (
    <DigimonAttacksTable
      ariaLabel={getTexts('DIGIMON_ATTACKS_LABEL')}
      rows={rows}
      variant="details"
    />
  )
}
