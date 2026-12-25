import type { GameListSortOption } from '../GameListControls'
import { GameListControls } from '../GameListControls'
import type { InventoryScreenControlsProps } from './InventoryScreenControls.type'
import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

export function InventoryScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: InventoryScreenControlsProps) {
  const sortOptions: GameListSortOption<
    InventoryScreenControlsProps['sortMethod']
  >[] = [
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

  return (
    <GameListControls
      format={format}
      sortValue={sortMethod}
      sortDirection={sortDirection}
      sortOptions={sortOptions}
      sortMenuLabel={getTexts('GAME_INVENTORY_SORT_MENU_LABEL')}
      defaultSortLabel={getTexts('GAME_INVENTORY_SORT_NAME')}
      onFormatChange={onFormatChange}
      onSortChange={onSortChange}
    />
  )
}
