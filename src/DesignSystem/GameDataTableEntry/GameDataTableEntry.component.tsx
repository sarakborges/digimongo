import { Button } from '@/DesignSystem/Button'

import type { GameDataTableEntryProps } from '@/DesignSystem/GameDataTableEntry/GameDataTableEntry.type'
import '@/DesignSystem/GameDataTableEntry/GameDataTableEntry.style.css'

export function GameDataTableEntry({
  visual,
  title,
  meta,
  onClick
}: GameDataTableEntryProps) {
  const content = (
    <>
      <span className="game-data-table-entry-visual">{visual}</span>
      <span className="game-data-table-entry-copy">
        <strong className="game-data-table-entry-title">{title}</strong>
        {meta != null && (
          <span className="game-data-table-entry-meta">{meta}</span>
        )}
      </span>
    </>
  )

  if (!onClick) {
    return <article className="game-data-table-entry">{content}</article>
  }

  return (
    <Button
      type="button"
      variant="ghost"
      data-control="game-data-table-entry"
      onClick={onClick}
    >
      {content}
    </Button>
  )
}
