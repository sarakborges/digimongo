import { Button } from '../../../../DesignSystem/Button'
import type { GameListSortScreenOptionProps } from './GameListSortScreenOption.type'

import './GameListSortScreenOption.style.css'

export function GameListSortScreenOption({
  option,
  active,
  sortDirection,
  directionLabel,
  onSelect
}: GameListSortScreenOptionProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className="game-list-sort-screen-option"
      role="menuitemradio"
      aria-checked={active}
      onClick={() => onSelect(option.value)}
    >
      <span>{option.label}</span>
      {option.icon}
      <span
        className="game-list-sort-screen-selected"
        data-active={active ? 'true' : undefined}
        aria-label={active ? directionLabel : undefined}
        aria-hidden={!active}
      >
        {sortDirection === 'ascending' ? '↑' : '↓'}
      </span>
    </Button>
  )
}
