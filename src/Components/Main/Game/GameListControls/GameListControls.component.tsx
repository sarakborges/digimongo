import { Button } from '../../../../DesignSystem/Button'
import { FaList, FaTableCells } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import { GameListSortScreen } from '../GameListSortScreen'
import type { GameListControlsProps } from './GameListControls.type'

import './GameListControls.style.css'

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
  const directionLabel = getTexts(
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  )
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
    <div className="game-list-controls">
      <Button
        type="button"
        size="control"
        data-control="view"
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
        directionLabel={directionLabel}
        onSortChange={onSortChange}
      />
    </div>
  )
}
