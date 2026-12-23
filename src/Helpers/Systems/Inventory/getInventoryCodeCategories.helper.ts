import { createElement } from 'react'
import type { ReactNode } from 'react'

import type {
  CatalogItem,
  DigimonAttribute,
  ItemCategory
} from '../../../Types'
import { getDigimonAttributePresentation } from '../../Digimon'
import { getTexts } from '../../Language'
import { FaMicrochip } from 'react-icons/fa6'

type InventoryCodeItem = CatalogItem & {
  quantity: number
  icon?: ReactNode
}

type InventoryCodeCategory = {
  category: ItemCategory
  items: InventoryCodeItem[]
}

export function getInventoryCodeCategories(
  fieldCodes: Record<string, number>,
  attributeCodes: Record<string, number>
): InventoryCodeCategory[] {
  const fieldItems = Object.entries(fieldCodes)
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
      icon: createElement(FaMicrochip, { 'aria-hidden': true })
    }))
  const attributeItems = Object.entries(attributeCodes)
    .filter(([attribute, quantity]) => attribute.trim() && quantity > 0)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([attribute, quantity]) => ({
      id: 'attribute-code-' + attribute,
      categoryId: 'attribute-code',
      name: getDigimonAttributePresentation(attribute as DigimonAttribute)
        .attribute,
      description: getTexts('GAME_INVENTORY_ATTRIBUTE_CODE_DESCRIPTION', {
        '{{NAME}}': getDigimonAttributePresentation(
          attribute as DigimonAttribute
        ).attribute
      }),
      quantity,
      icon: createElement(FaMicrochip, { 'aria-hidden': true })
    }))

  const categories: InventoryCodeCategory[] = [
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
