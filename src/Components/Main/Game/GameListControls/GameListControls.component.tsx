import { FaList, FaTableCells } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/GameListControls/GameListControls.style.css'
import type { GameListControlsProps } from '@/Components/Main/Game/GameListControls/GameListControls.type'
import { GameListSortScreen } from '@/Components/Main/Game/GameListSortScreen'

export function GameListControls<Value extends string>({
  format,
  sortValue,
  sortDirection,
  sortOptions,
  sortMenuLabel,
  defaultSortLabel,
  onFormatChange,
  onSortChange
}: GameListControlsProps<Value>) {
  const sortLabel =
    sortOptions.find((option) => option.value === sortValue)?.label ??
    defaultSortLabel
  const directionLabel = getSortDirectionLabel(sortDirection)
  const sortButtonLabel = getTexts('GAME_COLLECTION_SORT_BUTTON_LABEL', {
    '{{METHOD}}': sortLabel,
    '{{DIRECTION}}': directionLabel
  })
  const viewButtonLabel = getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
    '{{FORMAT}}': getTexts(
      format === 'table'
        ? 'GAME_COLLECTION_VIEW_LIST'
        : 'GAME_COLLECTION_VIEW_TABLE'
    )
  })

  return (
    <>
      <div className="game-list-view-control">
        <Button
          type="button"
          size="control"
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
      </div>
      <GameListSortScreen
        sortValue={sortValue}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={sortMenuLabel}
        sortButtonLabel={sortButtonLabel}
        directionLabel={directionLabel}
        onSortChange={onSortChange}
      />
    </>
  )
}
