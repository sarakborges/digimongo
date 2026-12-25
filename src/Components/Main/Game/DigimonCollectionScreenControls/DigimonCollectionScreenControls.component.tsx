import { FaArrowDownAZ, FaBolt, FaClock } from 'react-icons/fa6'
import type {
  DigimonCollectionSortMethod
} from '../../../../Types'
import type { GameListSortOption } from '../GameListControls'
import type { DigimonCollectionScreenControlsProps } from './DigimonCollectionScreenControls.type'

import { getTexts } from '../../../../Helpers/Language'

import { GameListControls } from '../GameListControls'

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
      value: 'cp',
      label: getTexts('GAME_COLLECTION_SORT_CP'),
      icon: <FaBolt aria-hidden="true" />
    }
  ]

  return (
    <GameListControls
      format={format}
      sortValue={sortMethod}
      sortDirection={sortDirection}
      sortOptions={sortOptions}
      sortMenuLabel={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
      defaultSortLabel={getTexts('GAME_COLLECTION_SORT_RECENT')}
      onFormatChange={onFormatChange}
      onSortChange={onSortChange}
    />
  )
}
