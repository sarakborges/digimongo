import { Button } from '@/DesignSystem/Button'
import type { ListItemProps } from '@/DesignSystem/ListItem/ListItem.type'
import '@/DesignSystem/ListItem/ListItem.style.css'

export function ListItem({
  leading,
  leadingSize,
  density,
  content,
  trailing,
  onClick
}: ListItemProps) {
  const itemContent = (
    <>
      {leading != null && <span data-slot="leading">{leading}</span>}
      <span data-slot="copy">{content}</span>
      {trailing != null && <span data-slot="trailing">{trailing}</span>}
    </>
  )

  return (
    <div
      className="list-item"
      data-density={density}
      data-leading-size={leadingSize}
      role="listitem"
    >
      {onClick ? (
        <Button
          type="button"
          variant="ghost"
          data-control="list-item-control"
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
