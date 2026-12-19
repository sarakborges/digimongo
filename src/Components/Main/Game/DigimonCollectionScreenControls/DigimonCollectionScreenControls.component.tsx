import { GameListControls } from '../../../../DesignSystem/GameListControls'
import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../../Types'
import { FaArrowDownAZ, FaBolt, FaClock } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

type DigimonCollectionScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: DigimonCollectionSortMethod
  sortDirection: DigimonCollectionSortDirection
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: DigimonCollectionSortMethod) => void
}

export function DigimonCollectionScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: DigimonCollectionScreenControlsProps) {
  const sortOptions = [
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
  const sortLabel =
    sortOptions.find((option) => option.value === sortMethod)?.label ??
    getTexts('GAME_COLLECTION_SORT_RECENT')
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
      sortMenuLabel={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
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
      onSortChange={(value) =>
        onSortChange(value as DigimonCollectionSortMethod)
      }
    />
  )
}
