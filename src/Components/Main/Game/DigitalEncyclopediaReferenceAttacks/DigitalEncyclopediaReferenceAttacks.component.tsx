import type { DigitalEncyclopediaReferenceAttacksProps } from './DigitalEncyclopediaReferenceAttacks.type'

import { getDigimonReferenceAttacks } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaReferenceAttacks.style.css'

export function DigitalEncyclopediaReferenceAttacks({
  attacks
}: DigitalEncyclopediaReferenceAttacksProps) {
  const referenceAttacks = getDigimonReferenceAttacks(attacks)

  return (
    <section
      className="digital-encyclopedia-reference-attacks"
      aria-label={getTexts('DIGIMON_ATTACKS_LABEL')}
    >
      <h3 className="digital-encyclopedia-reference-attacks-title">
        {getTexts('DIGIMON_ATTACKS_LABEL')}
      </h3>
      <div
        className="digital-encyclopedia-reference-attacks-table"
        role="table"
      >
        <div
          className="digital-encyclopedia-reference-attacks-header"
          role="row"
        >
          <span role="columnheader">
            {getTexts('DIGIMON_ATTACK_COLUMN_ATTACK')}
          </span>
          <span role="columnheader">
            {getTexts('DIGIMON_ATTACK_COLUMN_ELEMENT')}
          </span>
          <span role="columnheader">
            {getTexts('DIGIMON_ATTACK_COLUMN_DAMAGE')}
          </span>
          <span role="columnheader">
            {getTexts('DIGIMON_ATTACK_COLUMN_COOLDOWN')}
          </span>
        </div>
        <ul
          className="digital-encyclopedia-reference-attacks-list"
          role="rowgroup"
        >
          {referenceAttacks.map((attack) => (
            <li
              className="digital-encyclopedia-reference-attacks-item"
              key={attack.name}
              role="row"
              aria-label={[
                attack.name,
                attack.element,
                getTexts('DIGIMON_ATTACK_DAMAGE', {
                  '{{VALUE}}': String(attack.damage)
                }),
                getTexts('DIGIMON_ATTACK_COOLDOWN', {
                  '{{VALUE}}': String(attack.cooldown)
                })
              ].join(', ')}
            >
              <strong role="cell">{attack.name}</strong>
              <span role="cell">{attack.element}</span>
              <span role="cell">{attack.damage}</span>
              <span role="cell">
                {getTexts('DIGIMON_ATTACK_COOLDOWN_VALUE', {
                  '{{VALUE}}': String(attack.cooldown)
                })}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
