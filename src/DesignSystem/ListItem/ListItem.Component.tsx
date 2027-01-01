import { Button } from '@/DesignSystem/Button'
import type { ListItemProps } from '@/DesignSystem/ListItem/ListItem.Type'
import '@/DesignSystem/ListItem/ListItem.Style.css'

export function ListItem({
  leading,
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
    <div className="list-item" data-density={density} role="listitem">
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
