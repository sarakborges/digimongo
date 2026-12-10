import type { DigimonAttack } from '../../../../Types'

import { getTexts } from '../../../../Helpers/Language'

import '../DigimonDetailsAttacks/DigimonDetailsAttacks.style.css'
import './DigitalEncyclopediaAttackList.style.css'

type DigitalEncyclopediaAttackListProps = {
  attacks: DigimonAttack[]
}

export function DigitalEncyclopediaAttackList({
  attacks
}: DigitalEncyclopediaAttackListProps) {
  return (
    <section className="digital-encyclopedia-screen-section">
      <h2 className="digimon-details-screen-card-title">
        {getTexts('DIGIMON_ATTACKS_LABEL')}
      </h2>
      {attacks.length > 0 ? (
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
          {attacks.map((attack) => (
            <article className="digimon-details-screen-attack" key={attack.id}>
              <strong className="digimon-details-screen-attack-name">
                {attack.name}
                <small className="digital-encyclopedia-screen-attack-type">
                  {getTexts(
                    attack.type === 'fast'
                      ? 'DIGIMON_ATTACK_FAST'
                      : 'DIGIMON_ATTACK_CHARGED'
                  )}
                </small>
              </strong>
              <span className="digimon-details-screen-attack-element">
                {attack.element}
              </span>
              <span className="digimon-details-screen-attack-damage">
                {attack.damage}
              </span>
              <span className="digimon-details-screen-attack-cooldown">
                {attack.cooldown}s
              </span>
            </article>
          ))}
        </div>
      ) : (
        <p>—</p>
      )}
    </section>
  )
}
