import type { DigimonCollectionSortMethod } from '@/Types'
import { FaArrowDownAZ, FaBolt, FaClock, FaLayerGroup } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { ListViewControls } from '@/Components/molecules/ListViewControls'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen'
import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'
import type { DigimonCollectionScreenControlsProps } from '@/Components/organisms/DigimonCollectionScreenControls/DigimonCollectionScreenControls.type'

export function DigimonCollectionScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: DigimonCollectionScreenControlsProps) {
  const sortOptions: ListSortOption<DigimonCollectionSortMethod>[] = [
    {
      value: 'recent',
      label: getTexts('GAME_COLLECTION_SORT_RECENT'),
      icon: <FaClock aria-hidden="true" />
    },
    {
      value: 'name',
      label: getTexts('GAME_COLLECTION_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'stage',
      label: getTexts('GAME_COLLECTION_SORT_STAGE'),
      icon: <FaLayerGroup aria-hidden="true" />
    },
    {
      value: 'cp',
      label: getTexts('GAME_COLLECTION_SORT_CP'),
      icon: <FaBolt aria-hidden="true" />
    }
  ]

  return (
    <ListViewControls format={format} onFormatChange={onFormatChange}>
      <ListSortScreen
        sortValue={sortMethod}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
        onSortChange={onSortChange}
      />
    </ListViewControls>
  )
}
