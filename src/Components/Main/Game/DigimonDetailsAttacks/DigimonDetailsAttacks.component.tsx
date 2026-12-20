import type { DigimonAttack } from '../../../../Types'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsAttacks.style.css'

type DigimonDetailsAttacksProps = {
  attacks: { label: string; attack?: DigimonAttack }[]
}

export function DigimonDetailsAttacks({ attacks }: DigimonDetailsAttacksProps) {
  return (
    <section
      className="digimon-details-screen-attacks"
      aria-label={getTexts('DIGIMON_ATTACKS_LABEL')}
    >
      <div className="digimon-details-screen-attack-list">
        <div className="digimon-details-screen-attack-header" role="row">
          <span
            className="digimon-details-screen-card-title"
            role="columnheader"
          >
            {getTexts('DIGIMON_ATTACK_COLUMN_ATTACK')}
          </span>
          <span
            className="digimon-details-screen-card-title"
            role="columnheader"
          >
            {getTexts('DIGIMON_ATTACK_COLUMN_ELEMENT')}
          </span>
          <span
            className="digimon-details-screen-card-title"
            role="columnheader"
          >
            {getTexts('DIGIMON_ATTACK_COLUMN_DAMAGE')}
          </span>
          <span
            className="digimon-details-screen-card-title"
            role="columnheader"
          >
            {getTexts('DIGIMON_ATTACK_COLUMN_COOLDOWN')}
          </span>
        </div>
        {attacks.map(({ label, attack }) => (
          <article
            className="digimon-details-screen-attack"
            key={label}
            aria-label={
              attack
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
            }
          >
            <strong className="digimon-details-screen-attack-name">
              {attack?.name ?? getTexts('DIGIMON_ATTACK_UNAVAILABLE')}
            </strong>
            <span className="digimon-details-screen-attack-element">
              {attack?.element ?? '—'}
            </span>
            <span className="digimon-details-screen-attack-damage">
              {attack?.damage ?? '—'}
            </span>
            <span className="digimon-details-screen-attack-cooldown">
              {attack
                ? getTexts('DIGIMON_ATTACK_COOLDOWN_VALUE', {
                    '{{VALUE}}': String(attack.cooldown)
                  })
                : '—'}
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}
