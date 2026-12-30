import type { DigimonCollectionSortMethod } from '@/Types'
import { FaArrowDownAZ, FaBolt, FaClock, FaLayerGroup } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { GameListControls } from '@/Components/Main/Game/GameListControls'
import { GameListSortScreen } from '@/Components/Main/Game/GameListSortScreen'
import type { GameListSortOption } from '@/Components/Main/Game/GameListSortScreen'
import type { DigimonCollectionScreenControlsProps } from '@/Components/Main/Game/DigimonCollectionScreenControls/DigimonCollectionScreenControls.type'

export function DigimonCollectionScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: DigimonCollectionScreenControlsProps) {
  const sortOptions: GameListSortOption<DigimonCollectionSortMethod>[] = [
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
    <GameListControls format={format} onFormatChange={onFormatChange}>
      <GameListSortScreen
        sortValue={sortMethod}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
        onSortChange={onSortChange}
      />
    </GameListControls>
  )
}
