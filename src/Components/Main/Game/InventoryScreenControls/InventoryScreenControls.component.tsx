import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { ListViewControls } from '@/Components/molecules/ListViewControls'
import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen'
import type { InventoryScreenControlsProps } from '@/Components/Main/Game/InventoryScreenControls/InventoryScreenControls.type'

export function InventoryScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: InventoryScreenControlsProps) {
  const sortOptions: ListSortOption<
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
    <ListViewControls format={format} onFormatChange={onFormatChange}>
      <ListSortScreen
        sortValue={sortMethod}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={getTexts('GAME_INVENTORY_SORT_MENU_LABEL')}
        onSortChange={onSortChange}
      />
    </ListViewControls>
  )
}
