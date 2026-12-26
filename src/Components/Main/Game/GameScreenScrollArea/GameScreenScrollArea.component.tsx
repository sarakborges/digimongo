import type { GameScreenScrollAreaProps } from './GameScreenScrollArea.type'

import './GameScreenScrollArea.style.css'
import './GameScreenScrollAreaVariants.style.css'

export function GameScreenScrollArea({
  children,
  gutter = 'wide',
  contentSpacing = 'none',
  contentGap,
  bottomPadding,
  ...attributes
}: GameScreenScrollAreaProps) {
  return (
    <div
      {...attributes}
      className="game-screen-scroll-area"
      data-gutter={gutter}
      data-content-spacing={contentSpacing}
      data-content-gap={contentGap}
      data-bottom-padding={bottomPadding}
    >
      {children}
    </div>
  )
}
