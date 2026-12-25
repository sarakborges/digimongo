import { createElement, useMemo, useState } from 'react'

import { ITEM_CATALOG, ITEM_CATEGORIES } from '../../../GameData/Items'
import type { PlayerInventoryItem } from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'
import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'
import { getNextSortDirection } from '../Sorting'
import type {
  InventoryCategoryGroup,
  InventoryScreenTab,
  InventorySortDirection,
  InventorySortMethod,
  OwnedCatalogItem
} from './Inventory.type'
import { getInventoryCodeCategories } from './getInventoryCodeCategories.helper'
import { getInventoryItemTexts } from './getInventoryItemTexts.helper'
import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

const inventoryCategoryTextKeys: Partial<
  Record<string, Parameters<typeof getTexts>[0]>
> = {
  gifts: 'GAME_INVENTORY_CATEGORY_GIFTS'
}

export function useInventoryScreen(
  inventory: PlayerInventoryItem[],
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
  const [sortDirection, setSortDirection] =
    useState<InventorySortDirection>('ascending')

  const { itemCategories, resourceCategories } = useMemo(() => {
    const quantities = new Map<string, number>(
      inventory
        .filter((item) => item.itemId !== 'gift')
        .map((item) => [item.itemId, item.quantity] as const)
    )
    if (availableGifts > 0) {
      quantities.set('gift', availableGifts)
    }
    const sortItems = (first: OwnedCatalogItem, second: OwnedCatalogItem) => {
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

    const sharedResources: InventoryCategoryGroup = {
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
      .flatMap(([speciesId, quantity]): OwnedCatalogItem[] => {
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
    const speciesCodesCategory: InventoryCategoryGroup = {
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

  function handleSortChange(method: InventorySortMethod) {
    setSortDirection((current) =>
      getNextSortDirection(sortMethod, current, method)
    )
    setSortMethod(method)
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
