import type { GameScreenScrollAreaProps } from './GameScreenScrollArea.type'

import './GameScreenScrollArea.style.css'
import './GameScreenScrollAreaVariants.style.css'

export function GameScreenScrollArea({
  children,
  gutter = 'wide',
  contentSpacing = 'none',
  variant,
  ...attributes
}: GameScreenScrollAreaProps) {
  return (
    <div
      {...attributes}
      className="game-screen-scroll-area"
      data-gutter={gutter}
      data-content-spacing={contentSpacing}
      data-variant={variant}
    >
      {children}
    </div>
  )
}
