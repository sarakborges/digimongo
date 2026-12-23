import { useEffect, useId, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { GameListSortScreenOption } from '../GameListSortScreenOption'
import { GameScreenBackButton } from '../GameScreenBackButton'
import type { GameListSortScreenProps } from './GameListSortScreen.type'

import { getTexts } from '../../../../Helpers/Language'

import './GameListSortScreen.style.css'

export function GameListSortScreen({
  sortValue,
  sortDirection,
  sortOptions,
  sortMenuLabel,
  sortButtonLabel,
  onSortChange
}: GameListSortScreenProps) {
  const [open, setOpen] = useState(false)
  const screenId = useId()
  const selectedOption = sortOptions.find(
    (option) => option.value === sortValue
  )
  const directionLabel = getTexts(
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  )

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <div className="game-list-sort-screen-layer">
      <Button
        type="button"
        size="control"
        className="game-list-sort-screen-trigger"
        aria-label={sortButtonLabel}
        title={sortButtonLabel}
        aria-haspopup="menu"
        aria-controls={screenId}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {selectedOption?.icon}
        <span className="game-list-sort-screen-direction" aria-hidden="true">
          {sortDirection === 'ascending' ? '↑' : '↓'}
        </span>
      </Button>
      {open && (
        <div className="game-list-sort-screen-panel game-screen-surface">
          <div
            className="game-list-sort-screen-options"
            id={screenId}
            role="menu"
            aria-label={sortMenuLabel}
          >
            {sortOptions.map((option) => (
              <GameListSortScreenOption
                key={option.value}
                option={option}
                active={option.value === sortValue}
                sortDirection={sortDirection}
                directionLabel={directionLabel}
                onSelect={onSortChange}
              />
            ))}
          </div>
          <GameScreenBackButton
            ariaLabel={getTexts('UI_BACK_TO_MENU')}
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </div>
  )
}
