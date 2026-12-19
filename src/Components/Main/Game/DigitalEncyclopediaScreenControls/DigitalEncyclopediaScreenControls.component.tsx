import { GameListControls } from '../../../../DesignSystem/GameListControls'
import { FaArrowDownAZ, FaLayerGroup, FaShieldHalved } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

type SortMethod = 'name' | 'stage' | 'attribute'

type DigitalEncyclopediaScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: SortMethod
  sortDirection: 'ascending' | 'descending'
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: string) => void
}

export function DigitalEncyclopediaScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: DigitalEncyclopediaScreenControlsProps) {
  const sortOptions = [
    {
      value: 'name',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'stage',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_STAGE'),
      icon: <FaLayerGroup aria-hidden="true" />
    },
    {
      value: 'attribute',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_ATTRIBUTE'),
      icon: <FaShieldHalved aria-hidden="true" />
    }
  ]
  const sortLabel =
    sortOptions.find((option) => option.value === sortMethod)?.label ??
    getTexts('GAME_ENCYCLOPEDIA_SORT_NAME')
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
      sortMenuLabel={getTexts('GAME_ENCYCLOPEDIA_SORT_MENU_LABEL')}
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
