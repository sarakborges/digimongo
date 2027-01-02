import type { DigimonAttacksSectionProps } from './DigimonAttacksSection.Type'

import { getDigimonReferenceAttacks } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { DigimonAttackTable } from '@/Components/Organisms/DigimonAttackTable/Index'

import './DigimonAttacksSection.Style.css'

export function DigimonAttacksSection(props: DigimonAttacksSectionProps) {
  const attacks =
    props.variant === 'reference'
      ? getDigimonReferenceAttacks(props.attacks).map((attack) => ({
          label: attack.name,
          attack
        }))
      : props.attacks

  const rows = attacks.map(({ label, attack }) => {
    const name = attack?.name ?? getTexts('DIGIMON_ATTACK_UNAVAILABLE')
    const element = attack?.element ?? '—'
    const damage = attack ? String(attack.damage) : '—'
    const cooldown = attack
      ? getTexts('DIGIMON_ATTACK_COOLDOWN_VALUE', {
          '{{VALUE}}': String(attack.cooldown)
        })
      : '—'

    const ariaLabel = attack
      ? [
          label,
          name,
          element,
          getTexts('DIGIMON_ATTACK_DAMAGE', {
            '{{VALUE}}': String(attack.damage)
          }),
          getTexts('DIGIMON_ATTACK_COOLDOWN', {
            '{{VALUE}}': String(attack.cooldown)
          })
        ].join(', ')
      : label + ': ' + getTexts('DIGIMON_ATTACK_UNAVAILABLE')

    return {
      id: label,
      name,
      element,
      damage,
      cooldown,
      ariaLabel
    }
  })

  if (props.variant === 'reference') {
    return (
      <DigimonAttackTable
        rows={rows}
        ariaLabel={getTexts('DIGIMON_ATTACKS_LABEL')}
        title={getTexts('DIGIMON_ATTACKS_LABEL')}
      />
    )
  }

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
