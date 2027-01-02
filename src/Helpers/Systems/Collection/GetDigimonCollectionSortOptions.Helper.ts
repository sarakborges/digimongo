import { createElement } from 'react'

import { FaArrowDownAZ, FaBolt, FaClock, FaLayerGroup } from 'react-icons/fa6'

import type { DigimonCollectionSortMethod } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

import type { ListSortOption } from '@/Components/Molecules/ListSortOption/ListSortOption.Type'

export function getDigimonCollectionSortOptions(): ListSortOption<DigimonCollectionSortMethod>[] {
  return [
    {
      value: 'recent',
      label: getTexts('GAME_COLLECTION_SORT_RECENT'),
      icon: createElement(FaClock, { 'aria-hidden': true })
    },
    {
      value: 'name',
      label: getTexts('GAME_COLLECTION_SORT_NAME'),
      icon: createElement(FaArrowDownAZ, { 'aria-hidden': true })
    },
    {
      value: 'stage',
      label: getTexts('GAME_COLLECTION_SORT_STAGE'),
      icon: createElement(FaLayerGroup, { 'aria-hidden': true })
    },
    {
      value: 'cp',
      label: getTexts('GAME_COLLECTION_SORT_CP'),
      icon: createElement(FaBolt, { 'aria-hidden': true })
    }
  ]
}
