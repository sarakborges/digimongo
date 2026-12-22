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

import { DIGIMON_FIELD_BY_NAME } from '../../../GameData/Fields'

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
    .filter(
      ([field, quantity]) =>
        DIGIMON_FIELD_BY_NAME[field] && quantity > 0
    )
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([field, quantity]) => ({
      id: 'field-code-' + DIGIMON_FIELD_BY_NAME[field].id,
      categoryId: 'field-code',
      name: DIGIMON_FIELD_BY_NAME[field].name,
      description: '',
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
      description: '',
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
