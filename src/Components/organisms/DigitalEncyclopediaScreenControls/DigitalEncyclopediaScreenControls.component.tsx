import { FaArrowDownAZ, FaLayerGroup, FaShieldHalved } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { ListViewControls } from '@/Components/molecules/ListViewControls'
import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen'
import type { DigitalEncyclopediaScreenControlsProps } from '@/Components/organisms/DigitalEncyclopediaScreenControls/DigitalEncyclopediaScreenControls.type'

export function DigitalEncyclopediaScreenControls({
  format,
  sortMethod,
  sortDirection,
  onFormatChange,
  onSortChange
}: DigitalEncyclopediaScreenControlsProps) {
  const sortOptions: ListSortOption<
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
    <ListViewControls format={format} onFormatChange={onFormatChange}>
      <ListSortScreen
        sortValue={sortMethod}
        sortDirection={sortDirection}
        sortOptions={sortOptions}
        sortMenuLabel={getTexts('GAME_ENCYCLOPEDIA_SORT_MENU_LABEL')}
        onSortChange={onSortChange}
      />
    </ListViewControls>
  )
}
