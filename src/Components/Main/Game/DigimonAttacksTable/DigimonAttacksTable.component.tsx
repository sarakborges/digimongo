import type { DigimonAttacksTableProps } from './DigimonAttacksTable.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonAttacksTable.style.css'

export function DigimonAttacksTable({
  ariaLabel,
  rows,
  title,
  variant,
  scrollable = false
}: DigimonAttacksTableProps) {
  const columns = [
    getTexts('DIGIMON_ATTACK_COLUMN_ATTACK'),
    getTexts('DIGIMON_ATTACK_COLUMN_ELEMENT'),
    getTexts('DIGIMON_ATTACK_COLUMN_DAMAGE'),
    getTexts('DIGIMON_ATTACK_COLUMN_COOLDOWN')
  ]

  return (
    <section
      className="digimon-attacks-table"
      data-variant={variant}
      data-scrollable={scrollable}
      aria-label={ariaLabel}
    >
      {title && <h3 className="digimon-attacks-table-title">{title}</h3>}
      <div className="digimon-attacks-table-grid" role="table">
        <div className="digimon-attacks-table-header" role="row">
          {columns.map((column) => (
            <span
              className="digimon-attacks-table-heading"
              key={column}
              role="columnheader"
            >
              {column}
            </span>
          ))}
        </div>
        <div className="digimon-attacks-table-rows" role="rowgroup">
          {rows.map((row) => (
            <div
              className="digimon-attacks-table-row"
              key={row.id}
              role="row"
              aria-label={row.ariaLabel}
            >
              <strong className="digimon-attacks-table-name" role="cell">
                {row.name}
              </strong>
              <span className="digimon-attacks-table-element" role="cell">
                {row.element}
              </span>
              <span className="digimon-attacks-table-damage" role="cell">
                {row.damage}
              </span>
              <span className="digimon-attacks-table-cooldown" role="cell">
                {row.cooldown}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
