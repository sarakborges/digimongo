import { useMemo } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { InventoryCategory } from '../InventoryCategory'

import { ITEM_CATALOG, ITEM_CATEGORIES } from '../../../../GameData/Items'
import { getTexts } from '../../../../Helpers/Language'
import { usePlayerInventory } from '../../../../Helpers/Systems/Inventory'

import './InventoryScreen.style.css'

type InventoryScreenProps = {
  onBack: () => void
}

export function InventoryScreen({ onBack }: InventoryScreenProps) {
  const inventory = usePlayerInventory()
  const ownedCategories = useMemo(() => {
    const quantities = new Map(
      inventory.items.map((item) => [item.itemId, item.quantity])
    )

    return ITEM_CATEGORIES.filter((category) => category.enabled !== false)
      .sort(
        (first, second) => (first.sortOrder ?? 0) - (second.sortOrder ?? 0)
      )
      .map((category) => ({
        category,
        items: ITEM_CATALOG.filter(
          (item) =>
            item.enabled !== false &&
            item.categoryId === category.id &&
            (quantities.get(item.id) ?? 0) > 0
        )
          .sort(
            (first, second) =>
              (first.sortOrder ?? 0) - (second.sortOrder ?? 0)
          )
          .map((item) => ({
            ...item,
            quantity: quantities.get(item.id) ?? 0
          }))
      }))
      .filter((category) => category.items.length > 0)
  }, [inventory.items])

  return (
    <section
      className="inventory-screen game-screen-surface"
      aria-label={getTexts('GAME_INVENTORY_SCREEN_LABEL')}
    >
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_INVENTORY_BACK_LABEL')}
        onClick={onBack}
      />
      <header className="inventory-screen-heading">
        <h1>{getTexts('GAME_INVENTORY_TITLE')}</h1>
      </header>

      {inventory.status === 'loading' && (
        <p className="inventory-screen-status" role="status">
          {getTexts('GAME_INVENTORY_LOADING')}
        </p>
      )}

      {inventory.status === 'error' && (
        <div className="inventory-screen-status" role="alert">
          <h2>{getTexts('GAME_INVENTORY_ERROR_TITLE')}</h2>
          <p>{getTexts('GAME_INVENTORY_ERROR_DESCRIPTION')}</p>
          <Button type="button" onClick={inventory.retry}>
            {getTexts('GAME_INVENTORY_RETRY')}
          </Button>
        </div>
      )}

      {inventory.status === 'ready' &&
        (ownedCategories.length > 0 ? (
          <div className="inventory-screen-content">
            {ownedCategories.map(({ category, items }) => (
              <InventoryCategory
                key={category.id}
                category={category}
                items={items}
              />
            ))}
          </div>
        ) : (
          <DigimonCollectionEmptyState
            title={getTexts('GAME_INVENTORY_NO_ITEMS_TITLE')}
            description={getTexts('GAME_INVENTORY_NO_ITEMS_DESCRIPTION')}
          />
        ))}
    </section>
  )
}
