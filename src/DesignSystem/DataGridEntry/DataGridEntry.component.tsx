import { Button } from '@/DesignSystem/Button'

import type { DataGridEntryProps } from '@/DesignSystem/DataGridEntry/DataGridEntry.type'
import '@/DesignSystem/DataGridEntry/DataGridEntry.style.css'

export function DataGridEntry({
  visual,
  title,
  meta,
  onClick
}: DataGridEntryProps) {
  const content = (
    <>
      <span className="data-grid-entry-visual">{visual}</span>
      <span className="data-grid-entry-copy">
        <strong className="data-grid-entry-title">{title}</strong>
        {meta != null && (
          <span className="data-grid-entry-meta">{meta}</span>
        )}
      </span>
    </>
  )

  if (!onClick) {
    return <article className="data-grid-entry">{content}</article>
  }

  return (
    <Button
      type="button"
      variant="ghost"
      data-control="data-grid-entry"
      onClick={onClick}
    >
      {content}
    </Button>
  )
}
