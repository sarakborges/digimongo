import { createElement, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { ITEM_CATALOG, ITEM_CATEGORIES } from '../../../GameData/Items'
import type { CatalogItem, ItemCategory } from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'
import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'
import { getInventoryCodeCategories } from './getInventoryCodeCategories.helper'
import { getInventoryItemTexts } from './getInventoryItemTexts.helper'
import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

type OwnedItem = CatalogItem & {
  quantity: number
  icon?: ReactNode
}
type OwnedCategory = { category: ItemCategory; items: OwnedItem[] }
type InventorySortMethod = 'name' | 'quantity'
type SortDirection = 'ascending' | 'descending'
export type InventoryScreenTab = 'items' | 'resources'

const inventoryCategoryTextKeys: Partial<
  Record<string, Parameters<typeof getTexts>[0]>
> = {
  gifts: 'GAME_INVENTORY_CATEGORY_GIFTS'
}

export function useInventoryScreen(
  inventory: { itemId: string; quantity: number }[],
  availableGifts: number,
  digitalEnergy: number,
  codeFragments: number,
  speciesCodes: Record<string, number>,
  fieldCodes: Record<string, number>,
  attributeCodes: Record<string, number>
) {
  const [activeTab, setActiveTab] = useState<InventoryScreenTab>('items')
  const [displayFormat, setDisplayFormat] = usePersistentDisplayFormat(
    'digimongo.items.display-format'
  )
  const [sortMethod, setSortMethod] = useState<InventorySortMethod>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending')

  const { itemCategories, resourceCategories } = useMemo(() => {
    const quantities = new Map<string, number>(
      inventory
        .filter((item) => item.itemId !== 'gift')
        .map((item) => [item.itemId, item.quantity] as const)
    )
    if (availableGifts > 0) {
      quantities.set('gift', availableGifts)
    }
    const sortItems = (first: OwnedItem, second: OwnedItem) => {
      const comparison =
        sortMethod === 'quantity'
          ? first.quantity - second.quantity
          : first.name.localeCompare(second.name, getTextLocale(), {
              numeric: true,
              sensitivity: 'base'
            })

      return sortDirection === 'ascending' ? comparison : -comparison
    }
    const items = ITEM_CATEGORIES.filter(
      (category) => category.enabled !== false
    )
      .sort((first, second) => (first.sortOrder ?? 0) - (second.sortOrder ?? 0))
      .map((category) => {
        const categoryTextKey = inventoryCategoryTextKeys[category.id]
        if (!categoryTextKey) {
          throw new Error(
            'Missing inventory category localization: ' + category.id
          )
        }

        const categoryItems = ITEM_CATALOG.filter(
          (item) =>
            item.enabled !== false &&
            item.categoryId === category.id &&
            (quantities.get(item.id) ?? 0) > 0
        )
          .map((item) => {
            const itemTexts = getInventoryItemTexts(item.id)

            return {
              ...item,
              ...itemTexts,
              quantity: quantities.get(item.id) ?? 0
            }
          })
          .sort(sortItems)

        return {
          category: { ...category, name: getTexts(categoryTextKey) },
          items: categoryItems
        }
      })
      .filter((category) => category.items.length > 0)

    const sharedResources: OwnedCategory = {
      category: {
        id: 'shared-resources',
        name: getTexts('GAME_INVENTORY_SHARED_RESOURCES_TITLE'),
        sortOrder: 0
      },
      items: [
        {
          id: 'digital-energy',
          categoryId: 'shared-resources',
          name: getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL'),
          description: getTexts('GAME_INVENTORY_DIGITAL_ENERGY_DESCRIPTION'),
          quantity: digitalEnergy,
          icon: createElement(FaBolt, { 'aria-hidden': true })
        },
        {
          id: 'code-fragments',
          categoryId: 'shared-resources',
          name: getTexts('GAME_PLAYER_PROFILE_CODE_FRAGMENTS_LABEL'),
          description: getTexts('GAME_INVENTORY_CODE_FRAGMENTS_DESCRIPTION'),
          quantity: codeFragments,
          icon: createElement(FaMicrochip, { 'aria-hidden': true })
        }
      ]
    }
    const speciesCodeItems = Object.entries(speciesCodes)
      .flatMap(([speciesId, quantity]): OwnedItem[] => {
        const species = DIGIMON_SPECIES[speciesId]
        if (!species || quantity <= 0) return []

        return [
          {
            id: `species-code-${speciesId}`,
            categoryId: 'species-code',
            name: species.name,
            description: getTexts('GAME_INVENTORY_SPECIES_CODE_DESCRIPTION', {
              '{{NAME}}': species.name
            }),
            quantity,
            icon: createElement(FaMicrochip, { 'aria-hidden': true })
          }
        ]
      })
      .sort(sortItems)
    const speciesCodesCategory: OwnedCategory = {
      category: {
        id: 'species-code',
        name: getTexts('GAME_INVENTORY_SPECIES_CODE_TITLE'),
        sortOrder: 1
      },
      items: speciesCodeItems
    }

    return {
      itemCategories: items,
      resourceCategories: [
        sharedResources,
        speciesCodesCategory,
        ...getInventoryCodeCategories(fieldCodes, attributeCodes).map(
          ({ category, items }) => ({
            category,
            items: items.sort(sortItems)
          })
        )
      ]
    }
  }, [
    availableGifts,
    codeFragments,
    digitalEnergy,
    inventory,
    fieldCodes,
    attributeCodes,
    sortDirection,
    sortMethod,
    speciesCodes
  ])

  function handleSortChange(value: string) {
    const nextMethod = value as InventorySortMethod
    if (nextMethod === sortMethod) {
      setSortDirection((current) =>
        current === 'ascending' ? 'descending' : 'ascending'
      )
      return
    }

    setSortMethod(nextMethod)
    setSortDirection('ascending')
  }

  return {
    activeTab,
    setActiveTab,
    itemCategories,
    resourceCategories,
    displayFormat,
    setDisplayFormat,
    sortMethod,
    sortDirection,
    handleSortChange
  }
}
