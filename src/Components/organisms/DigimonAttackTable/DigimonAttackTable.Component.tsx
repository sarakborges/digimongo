import { getTexts } from '@/Helpers/Language'

import '@/Components/organisms/DigimonAttackTable/DigimonAttackTable.Style.css'
import type { DigimonAttackTableProps } from '@/Components/organisms/DigimonAttackTable/DigimonAttackTable.Type'

export function DigimonAttackTable({
  rows,
  ariaLabel,
  title
}: DigimonAttackTableProps) {
  const columnLabels = {
    name: getTexts('DIGIMON_ATTACK_COLUMN_ATTACK'),
    element: getTexts('DIGIMON_ATTACK_COLUMN_ELEMENT'),
    damage: getTexts('DIGIMON_ATTACK_COLUMN_DAMAGE'),
    cooldown: getTexts('DIGIMON_ATTACK_COLUMN_COOLDOWN')
  }

  return (
    <section className="digimon-attack-table" aria-label={ariaLabel}>
      {title && <h3 className="digimon-attack-table-title">{title}</h3>}
      <div
        className="digimon-attack-table-content"
        role="table"
        aria-label={ariaLabel}
      >
        <div className="digimon-attack-table-header" role="row">
          {Object.keys(columnLabels).map((column) => (
            <span
              key={column}
              data-slot="header-cell"
              data-column={column}
              role="columnheader"
            >
              {columnLabels[column as keyof typeof columnLabels]}
            </span>
          ))}
        </div>
        <div className="digimon-attack-table-rows" role="rowgroup">
          {rows.map((row) => {
            const { id, ariaLabel: rowAriaLabel, ...cells } = row

            return (
              <div
                className="digimon-attack-table-row"
                key={id}
                role="row"
                aria-label={rowAriaLabel}
              >
                {Object.keys(cells).map((column) => {
                  const cell = column as keyof typeof cells
                  const Cell = cell === 'name' ? 'strong' : 'span'

                  return (
                    <Cell
                      className={'digimon-attack-table-' + cell}
                      data-slot="cell"
                      key={cell}
                      role="cell"
                    >
                      {cells[cell]}
                    </Cell>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
