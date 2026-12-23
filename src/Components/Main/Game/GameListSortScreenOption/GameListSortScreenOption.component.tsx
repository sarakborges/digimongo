import { Button } from '../../../../DesignSystem/Button'
import type { GameListSortOption } from '../GameListSortScreen/GameListSortScreen.type'

import './GameListSortScreenOption.style.css'

type GameListSortScreenOptionProps = {
  option: GameListSortOption
  active: boolean
  sortDirection: 'ascending' | 'descending'
  directionLabel: string
  onSelect: (value: string) => void
}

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
        className={[
          'game-list-sort-screen-selected',
          active ? 'game-list-sort-screen-selected-active' : ''
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={active ? directionLabel : undefined}
        aria-hidden={!active}
      >
        {sortDirection === 'ascending' ? '↑' : '↓'}
      </span>
    </Button>
  )
}
