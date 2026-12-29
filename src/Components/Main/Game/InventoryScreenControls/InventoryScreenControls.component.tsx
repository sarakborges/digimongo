import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { GameListControls } from '@/Components/Main/Game/GameListControls'
import type { GameListSortOption } from '@/Components/Main/Game/GameListSortScreen'
import { GameListSortScreen } from '@/Components/Main/Game/GameListSortScreen'
import type { InventoryScreenControlsProps } from '@/Components/Main/Game/InventoryScreenControls/InventoryScreenControls.type'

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
    <GameListControls format={format} onFormatChange={onFormatChange}>
      <GameListSortScreen
        sortValue={sortMethod}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={getTexts('GAME_INVENTORY_SORT_MENU_LABEL')}
        onSortChange={onSortChange}
      />
    </GameListControls>
  )
}
