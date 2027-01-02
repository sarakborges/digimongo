import { createElement } from 'react'

import { FaArrowDownAZ, FaArrowDownWideShort } from 'react-icons/fa6'

import type { InventorySortMethod } from './Inventory.Type'

import { getTexts } from '@/Helpers/Language/Index'

import type { ListSortOption } from '@/Components/Molecules/ListSortOption/ListSortOption.Type'

export function getInventorySortOptions(): ListSortOption<InventorySortMethod>[] {
  return [
    {
      value: 'name',
      label: getTexts('GAME_INVENTORY_SORT_NAME'),
      icon: createElement(FaArrowDownAZ, { 'aria-hidden': true })
    },
    {
      value: 'quantity',
      label: getTexts('GAME_INVENTORY_SORT_QUANTITY'),
      icon: createElement(FaArrowDownWideShort, { 'aria-hidden': true })
    }
  ]
}
