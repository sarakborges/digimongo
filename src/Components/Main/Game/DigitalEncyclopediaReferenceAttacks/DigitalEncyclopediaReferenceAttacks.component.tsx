import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaReferenceAttacks.style.css'

type DigitalEncyclopediaReferenceAttacksProps = {
  attacks: string[]
}

export function DigitalEncyclopediaReferenceAttacks({
  attacks
}: DigitalEncyclopediaReferenceAttacksProps) {
  return (
    <section
      className="digital-encyclopedia-reference-attacks"
      aria-label={getTexts('DIGIMON_ATTACKS_LABEL')}
    >
      <h3 className="digital-encyclopedia-reference-attacks-title">
        {getTexts('DIGIMON_ATTACKS_LABEL')}
      </h3>
      <ul className="digital-encyclopedia-reference-attacks-list">
        {attacks.map((attack) => (
          <li className="digital-encyclopedia-reference-attacks-item" key={attack}>
            {attack}
          </li>
        ))}
      </ul>
    </section>
  )
}
