import type { GameScreenScrollAreaProps } from './GameScreenScrollArea.type'

import './GameScreenScrollArea.style.css'

export function GameScreenScrollArea({
  children,
  className,
  gutter = 'wide',
  contentSpacing = 'none',
  ...props
}: GameScreenScrollAreaProps) {
  return (
    <div
      {...props}
      className={['game-screen-scroll-area', className].filter(Boolean).join(' ')}
      data-gutter={gutter}
      data-content-spacing={contentSpacing}
    >
      {children}
    </div>
  )
}
