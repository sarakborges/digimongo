import { Button } from '@/DesignSystem/Button'
import type { GameListItemProps } from '@/DesignSystem/GameListItem/GameListItem.type'
import '@/DesignSystem/GameListItem/GameListItem.style.css'

export function GameListItem({
  leading,
  leadingSize,
  density,
  content,
  trailing,
  onClick
}: GameListItemProps) {
  const itemContent = (
    <>
      {leading != null && <span data-slot="leading">{leading}</span>}
      <span data-slot="copy">{content}</span>
      {trailing != null && <span data-slot="trailing">{trailing}</span>}
    </>
  )

  return (
    <div
      className="game-list-item"
      data-density={density}
      data-leading-size={leadingSize}
      role="listitem"
    >
      {onClick ? (
        <Button
          type="button"
          variant="ghost"
          data-control="game-list-item-control"
          onClick={onClick}
        >
          {itemContent}
        </Button>
      ) : (
        <div data-slot="control">{itemContent}</div>
      )}
    </div>
  )
}
