import { createElement } from 'react'

import { getInventoryCodeCategories } from './GetInventoryCodeCategories.Helper'
import type {
  InventoryCategoryGroup,
  InventorySortComparator,
  OwnedCatalogItem
} from './Inventory.Type'
import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTexts } from '@/Helpers/Language/Index'

export function getInventoryResourceCategories(
  digitalEnergy: number,
  codeFragments: number,
  speciesCodes: Record<string, number>,
  fieldCodes: Record<string, number>,
  attributeCodes: Record<string, number>,
  sortItems: InventorySortComparator
): InventoryCategoryGroup[] {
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
          icon: createElement(FaMicrochip, { 'aria-hidden': true }),
          artwork: `/digimon-portraits/${species.id}.png`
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
  const codeCategories = getInventoryCodeCategories(
    fieldCodes,
    attributeCodes
  ).map(({ category, items }) => ({
    category,
    items: items.sort(sortItems)
  }))

  return [sharedResources, speciesCodesCategory, ...codeCategories]
}
