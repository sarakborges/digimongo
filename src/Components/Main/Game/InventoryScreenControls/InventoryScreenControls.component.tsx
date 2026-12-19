import { GameListControls } from '../../../../DesignSystem/GameListControls'
import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

type InventoryScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: string
  sortDirection: 'ascending' | 'descending'
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: string) => void
}

export function InventoryScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: InventoryScreenControlsProps) {
  const sortOptions = [
    {
      value: 'name',
      label: getTexts('GAME_INVENTORY_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'quantity',
      label: getTexts('GAME_INVENTORY_SORT_QUANTITY'),
      icon: <FaArrowDownWideShort aria-hidden="true" />
    }
  ]
  const sortLabel =
    sortOptions.find((option) => option.value === sortMethod)?.label ??
    getTexts('GAME_INVENTORY_SORT_NAME')
  const directionLabel = getTexts(
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  )

  return (
    <GameListControls
      format={format}
      sortValue={sortMethod}
      sortDirection={sortDirection}
      sortOptions={sortOptions}
      sortMenuLabel={getTexts('GAME_INVENTORY_SORT_MENU_LABEL')}
      sortButtonLabel={getTexts('GAME_COLLECTION_SORT_BUTTON_LABEL', {
        '{{METHOD}}': sortLabel,
        '{{DIRECTION}}': directionLabel
      })}
      viewButtonLabel={getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
        '{{FORMAT}}': getTexts(
          format === 'table'
            ? 'GAME_COLLECTION_VIEW_LIST'
            : 'GAME_COLLECTION_VIEW_TABLE'
        )
      })}
      onFormatChange={onFormatChange}
      onSortChange={onSortChange}
    />
  )
}
