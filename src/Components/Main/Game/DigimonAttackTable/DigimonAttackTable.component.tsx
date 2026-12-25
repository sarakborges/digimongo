import type { DigimonAttackTableProps } from './DigimonAttackTable.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonAttackTable.style.css'
import './DigimonAttackTableVariants.style.css'

export function DigimonAttackTable({
  rows,
  variant,
  ariaLabel,
  title
}: DigimonAttackTableProps) {
  return (
    <section
      className="digimon-attack-table"
      data-variant={variant}
      aria-label={ariaLabel}
    >
      {title && <h3 className="digimon-attack-table-title">{title}</h3>}
      <div
        className="digimon-attack-table-content"
        role="table"
        aria-label={ariaLabel}
      >
        <div className="digimon-attack-table-header" role="row">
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
        <div className="digimon-attack-table-rows" role="rowgroup">
          {rows.map((row) => (
            <div
              className="digimon-attack-table-row"
              key={row.id}
              role="row"
              aria-label={row.ariaLabel}
            >
              <strong className="digimon-attack-table-name" role="cell">
                {row.name}
              </strong>
              <span className="digimon-attack-table-element" role="cell">
                {row.element}
              </span>
              <span className="digimon-attack-table-damage" role="cell">
                {row.damage}
              </span>
              <span className="digimon-attack-table-cooldown" role="cell">
                {row.cooldown}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
