import type { ListSortOptionProps } from './ListSortOption.Type'

import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting/Index'

import { Button } from '@/DesignSystem/Button/Index'

import './ListSortOption.Style.css'

export function ListSortOption<Value extends string>({
  option,
  active,
  sortDirection,
  onSelect
}: ListSortOptionProps<Value>) {
  return (
    <Button
      type="button"
      variant="sort-option"
      role="menuitemradio"
      aria-checked={active}
      onClick={() => onSelect(option.value)}
    >
      <span>{option.label}</span>
      {option.icon}
      <span
        className="game-list-sort-screen-selected"
        data-active={active ? 'true' : undefined}
        aria-label={active ? getSortDirectionLabel(sortDirection) : undefined}
        aria-hidden={!active}
      >
        {sortDirection === 'ascending' ? '↑' : '↓'}
      </span>
    </Button>
  )
}
