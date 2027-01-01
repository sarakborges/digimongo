import { getDigimonReferenceAttacks } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { DigimonAttackTable } from '@/Components/organisms/DigimonAttackTable/Index'
import '@/Components/organisms/DigimonAttacksSection/DigimonAttacksSection.Style.css'
import type { DigimonAttacksSectionProps } from '@/Components/organisms/DigimonAttacksSection/DigimonAttacksSection.Type'

export function DigimonAttacksSection(props: DigimonAttacksSectionProps) {
  if (props.variant === 'reference') {
    const rows = getDigimonReferenceAttacks(props.attacks).map((attack) => ({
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
        ariaLabel={getTexts('DIGIMON_ATTACKS_LABEL')}
        title={getTexts('DIGIMON_ATTACKS_LABEL')}
      />
    )
  }

  const rows = props.attacks.map(({ label, attack }) => ({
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
        const title = props.attacks[index].label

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
