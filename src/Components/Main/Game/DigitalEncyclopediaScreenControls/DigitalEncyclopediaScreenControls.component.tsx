import { FaArrowDownAZ, FaLayerGroup, FaShieldHalved } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import type { DigitalEncyclopediaScreenControlsProps } from '@/Components/Main/Game/DigitalEncyclopediaScreenControls/DigitalEncyclopediaScreenControls.type'
import type { GameListSortOption } from '@/Components/Main/Game/GameListControls'
import { GameListControls } from '@/Components/Main/Game/GameListControls'

export function DigitalEncyclopediaScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: DigitalEncyclopediaScreenControlsProps) {
  const sortOptions: GameListSortOption<
    DigitalEncyclopediaScreenControlsProps['sortMethod']
  >[] = [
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

  return (
    <GameListControls
      format={format}
      sortValue={sortMethod}
      sortDirection={sortDirection}
      sortOptions={sortOptions}
      sortMenuLabel={getTexts('GAME_ENCYCLOPEDIA_SORT_MENU_LABEL')}
      defaultSortLabel={getTexts('GAME_ENCYCLOPEDIA_SORT_NAME')}
      onFormatChange={onFormatChange}
      onSortChange={onSortChange}
    />
  )
}
