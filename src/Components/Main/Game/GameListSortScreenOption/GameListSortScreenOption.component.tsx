import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/GameListSortScreenOption/GameListSortScreenOption.style.css'
import type { GameListSortScreenOptionProps } from '@/Components/Main/Game/GameListSortScreenOption/GameListSortScreenOption.type'

export function GameListSortScreenOption<Value extends string>({
  option,
  active,
  sortDirection,
  onSelect
}: GameListSortScreenOptionProps<Value>) {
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
