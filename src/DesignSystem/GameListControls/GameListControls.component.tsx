import { Button } from '../Button'
import { FaList, FaTableCells } from 'react-icons/fa6'

import { GameListSortScreen } from '../../Components/Main/Game/GameListSortScreen'
import type { GameListSortOption } from '../../Components/Main/Game/GameListSortScreen'

import './GameListControls.style.css'

type GameListControlsProps = {
  format: 'table' | 'list'
  sortValue: string
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption[]
  sortMenuLabel: string
  viewButtonLabel: string
  sortButtonLabel: string
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (value: string) => void
}

export function GameListControls({
  format,
  sortValue,
  sortDirection,
  sortOptions,
  sortMenuLabel,
  viewButtonLabel,
  sortButtonLabel,
  onFormatChange,
  onSortChange
}: GameListControlsProps) {
  return (
    <div className="game-list-controls">
      <Button
        type="button"
        size="control"
        className="game-list-controls-view"
        aria-label={viewButtonLabel}
        title={viewButtonLabel}
        onClick={() => onFormatChange(format === 'table' ? 'list' : 'table')}
      >
        {format === 'table' ? (
          <FaList aria-hidden="true" />
        ) : (
          <FaTableCells aria-hidden="true" />
        )}
      </Button>
      <GameListSortScreen
        sortValue={sortValue}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={sortMenuLabel}
        sortButtonLabel={sortButtonLabel}
        onSortChange={onSortChange}
      />
    </div>
  )
}
