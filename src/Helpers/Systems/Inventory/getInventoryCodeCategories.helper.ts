import { createElement } from 'react'

import { FaMicrochip } from 'react-icons/fa6'

import type { DigimonAttribute } from '../../../Types'
import type {
  InventoryCategoryGroup,
  OwnedCatalogItem
} from './Inventory.type'

import {
  DIGIMON_FIELD_BY_ID,
  DIGIMON_FIELD_BY_NAME
} from '../../../GameData/Fields'
import { getDigimonAttributePresentation } from '../../Digimon'
import { getTexts } from '../../Language'

export function getInventoryCodeCategories(
  fieldCodes: Record<string, number>,
  attributeCodes: Record<string, number>
): InventoryCategoryGroup[] {
  const fieldItems: OwnedCatalogItem[] = Object.entries(fieldCodes)
    .filter(([field, quantity]) => field.trim() && quantity > 0)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([field, quantity]) => ({
      id: 'field-code-' + field,
      categoryId: 'field-code',
      name: field,
      description: getTexts('GAME_INVENTORY_FIELD_CODE_DESCRIPTION', {
        '{{NAME}}': field
      }),
      quantity,
      icon: createElement(FaMicrochip, { 'aria-hidden': true }),
      artwork:
        DIGIMON_FIELD_BY_ID[field]?.image ??
        DIGIMON_FIELD_BY_NAME[field]?.image
    }))
  const attributeItems: OwnedCatalogItem[] = Object.entries(
    attributeCodes
  )
    .filter(([attribute, quantity]) => attribute.trim() && quantity > 0)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([attribute, quantity]) => {
      const presentation = getDigimonAttributePresentation(
        attribute as DigimonAttribute
      )

      return {
        id: 'attribute-code-' + attribute,
        categoryId: 'attribute-code',
        name: presentation.attribute,
        description: getTexts(
          'GAME_INVENTORY_ATTRIBUTE_CODE_DESCRIPTION',
          {
            '{{NAME}}': presentation.attribute
          }
        ),
        quantity,
        icon: createElement(FaMicrochip, { 'aria-hidden': true }),
        artwork: presentation.attributeImage
      }
    })

  const categories: InventoryCategoryGroup[] = [
    {
      category: {
        id: 'field-code',
        name: getTexts('GAME_INVENTORY_FIELD_CODE_TITLE'),
        sortOrder: 2
      },
      items: fieldItems
    },
    {
      category: {
        id: 'attribute-code',
        name: getTexts('GAME_INVENTORY_ATTRIBUTE_CODE_TITLE'),
        sortOrder: 3
      },
      items: attributeItems
    }
  ]

  return categories.filter(({ items }) => items.length > 0)
}
