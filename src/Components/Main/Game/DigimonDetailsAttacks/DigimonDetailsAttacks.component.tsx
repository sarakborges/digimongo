import { DigimonAttackTable } from '@/Components/Main/Game/DigimonAttackTable'
import type { DigimonDetailsAttacksProps } from '@/Components/Main/Game/DigimonDetailsAttacks/DigimonDetailsAttacks.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonDetailsAttacks/DigimonDetailsAttacks.style.css'

export function DigimonDetailsAttacks({ attacks }: DigimonDetailsAttacksProps) {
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
