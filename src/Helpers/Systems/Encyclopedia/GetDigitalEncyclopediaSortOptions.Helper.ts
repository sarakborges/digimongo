import { createElement } from 'react'

import { FaArrowDownAZ, FaLayerGroup, FaShieldHalved } from 'react-icons/fa6'

import type { DigitalEncyclopediaSortMethod } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

import type { ListSortOption } from '@/Components/Molecules/ListSortOption/ListSortOption.Type'

export function getDigitalEncyclopediaSortOptions(): ListSortOption<DigitalEncyclopediaSortMethod>[] {
  return [
    {
      value: 'name',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_NAME'),
      icon: createElement(FaArrowDownAZ, { 'aria-hidden': true })
    },
    {
      value: 'stage',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_STAGE'),
      icon: createElement(FaLayerGroup, { 'aria-hidden': true })
    },
    {
      value: 'attribute',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_ATTRIBUTE'),
      icon: createElement(FaShieldHalved, { 'aria-hidden': true })
    }
  ]
}
