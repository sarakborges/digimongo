import type { GameMapSurfaceProps } from './GameMapSurface.Type'

import './GameMapSurface.Style.css'

export function GameMapSurface({
  containerRef,
  isVisible,
  label
}: GameMapSurfaceProps) {
  return (
    <div
      ref={containerRef}
      className="game-map"
      data-visible={isVisible}
      aria-label={label}
    />
  )
}
