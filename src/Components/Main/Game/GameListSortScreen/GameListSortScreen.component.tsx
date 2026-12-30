import { useEffect, useId, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/GameListSortScreen/GameListSortScreen.style.css'
import type { GameListSortScreenProps } from '@/Components/Main/Game/GameListSortScreen/GameListSortScreen.type'
import { GameListSortScreenOption } from '@/Components/Main/Game/GameListSortScreenOption'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { MainScreenBackdrop } from '@/Components/Main/MainScreenBackdrop'

export function GameListSortScreen<Value extends string>({
  sortValue,
  sortDirection,
  sortOptions,
  sortMenuLabel,
  sortButtonLabel: customSortButtonLabel,
  onSortChange
}: GameListSortScreenProps<Value>) {
  const [open, setOpen] = useState(false)
  const screenId = useId()
  const selectedOption = sortOptions.find(
    (option) => option.value === sortValue
  )
  const sortLabel = selectedOption?.label ?? sortOptions[0]?.label ?? ''
  const directionLabel = getSortDirectionLabel(sortDirection)
  const sortButtonLabel =
    customSortButtonLabel ??
    getTexts('GAME_COLLECTION_SORT_BUTTON_LABEL', {
      '{{METHOD}}': sortLabel,
      '{{DIRECTION}}': directionLabel
    })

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
      <div className="game-list-sort-screen-trigger">
        <Button
          type="button"
          size="control"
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
      </div>
      {open && (
        <div className="game-list-sort-screen-panel">
          <MainScreenBackdrop />
          <div
            className="game-list-sort-screen-options"
            id={screenId}
            role="menu"
            aria-label={sortMenuLabel ?? sortButtonLabel}
          >
            {sortOptions.map((option) => (
              <GameListSortScreenOption
                key={option.value}
                option={option}
                active={option.value === sortValue}
                sortDirection={sortDirection}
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
