import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting/Index'

import { Button } from '@/DesignSystem/Button'

import '@/Components/molecules/ListSortOption/ListSortOption.style.css'
import type { ListSortOptionProps } from '@/Components/molecules/ListSortOption/ListSortOption.type'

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
