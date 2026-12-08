import type { ReactNode } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../../Types'

import './DigimonCollectionSortOption.style.css'

type DigimonCollectionSortOptionProps = {
  method: DigimonCollectionSortMethod
  label: string
  icon: ReactNode
  active: boolean
  sortDirection: DigimonCollectionSortDirection
  sortDirectionLabel: string
  onSelect: (method: DigimonCollectionSortMethod) => void
}

export function DigimonCollectionSortOption({
  method,
  label,
  icon,
  active,
  sortDirection,
  sortDirectionLabel,
  onSelect
}: DigimonCollectionSortOptionProps) {
  return (
    <Button
      type="button"
      role="menuitemradio"
      aria-checked={active}
      className="digimon-collection-screen-sort-option"
      onClick={() => onSelect(method)}
    >
      <span>{label}</span>
      {icon}
      <span
        className={[
          'digimon-collection-screen-sort-selected',
          active ? 'digimon-collection-screen-sort-selected-active' : ''
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={active ? sortDirectionLabel : undefined}
        aria-hidden={!active}
      >
        {sortDirection === 'ascending' ? '↑' : '↓'}
      </span>
    </Button>
  )
}
