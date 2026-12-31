import { getTexts } from '@/Helpers/Language'

import { DigimonAttackTable } from '@/Components/organisms/DigimonAttackTable'
import '@/Components/organisms/DigimonAttacksSection/DigimonAttacksSection.style.css'
import type { DigimonAttacksSectionProps } from '@/Components/organisms/DigimonAttacksSection/DigimonAttacksSection.type'

export function DigimonAttacksSection({ attacks }: DigimonAttacksSectionProps) {
  const rows = attacks.map(({ label, attack }) => ({
    id: label,
    name: attack?.name ?? getTexts('DIGIMON_ATTACK_UNAVAILABLE'),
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
      : label + ': ' + getTexts('DIGIMON_ATTACK_UNAVAILABLE')
  }))

  return (
    <div className="digimon-details-attacks">
      {rows.map((row, index) => {
        const title = attacks[index].label

        return (
          <DigimonAttackTable
            key={row.id}
            rows={[row]}
            title={title}
            ariaLabel={getTexts('DIGIMON_ATTACKS_LABEL') + ': ' + title}
          />
        )
      })}
    </div>
  )
}
