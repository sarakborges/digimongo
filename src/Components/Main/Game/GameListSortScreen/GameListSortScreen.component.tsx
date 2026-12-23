import { useEffect, useId, useState } from 'react'
import type { ReactNode } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'
import { GameScreenBackButton } from '../GameScreenBackButton'

import './GameListSortScreen.style.css'

export type GameListSortOption = {
  value: string
  label: string
  icon: ReactNode
}

type GameListSortScreenProps = {
  sortValue: string
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption[]
  sortMenuLabel: string
  sortButtonLabel: string
  onSortChange: (value: string) => void
}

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
            {sortOptions.map((option) => {
              const active = option.value === sortValue

              return (
                <Button
                  key={option.value}
                  type="button"
                  variant="ghost"
                  className="game-list-sort-screen-option"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => onSortChange(option.value)}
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
            })}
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
