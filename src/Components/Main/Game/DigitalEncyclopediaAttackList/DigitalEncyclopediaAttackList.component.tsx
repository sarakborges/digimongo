import type { DigimonAttack } from '../../../../Types'

import { getTexts } from '../../../../Helpers/Language'

type DigitalEncyclopediaAttackListProps = {
  attacks: DigimonAttack[]
}

export function DigitalEncyclopediaAttackList({
  attacks
}: DigitalEncyclopediaAttackListProps) {
  return (
    <section className="digital-encyclopedia-screen-section">
      <h2>{getTexts('DIGIMON_ATTACKS_LABEL')}</h2>
      {attacks.length > 0 ? (
        <div className="digital-encyclopedia-screen-attacks">
          {attacks.map((attack) => (
            <article
              className="digital-encyclopedia-screen-attack"
              key={attack.id}
            >
              <div className="digital-encyclopedia-screen-attack-heading">
                <strong>{attack.name}</strong>
                <span>
                  {getTexts(
                    attack.type === 'fast'
                      ? 'DIGIMON_ATTACK_FAST'
                      : 'DIGIMON_ATTACK_CHARGED'
                  )}
                </span>
              </div>
              <div className="digital-encyclopedia-screen-attack-values">
                <span>{attack.element}</span>
                <span>
                  {getTexts('DIGIMON_ATTACK_DAMAGE', {
                    '{{VALUE}}': String(attack.damage)
                  })}
                </span>
                <span>
                  {getTexts('DIGIMON_ATTACK_COOLDOWN', {
                    '{{VALUE}}': String(attack.cooldown)
                  })}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p>—</p>
      )}
    </section>
  )
}
