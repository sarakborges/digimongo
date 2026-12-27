import type { GameScreenContentPanelProps } from '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanel.type'

import '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanel.style.css'
import '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanelMotion.style.css'

export function GameScreenContentPanel({
  children,
  enterAnimation,
  controls,
  controlsPlacement,
  touchAction,
  ...attributes
}: GameScreenContentPanelProps) {
  return (
    <div
      {...attributes}
      className="game-screen-content-panel"
      data-enter-animation={enterAnimation}
      data-controls-placement={controlsPlacement}
      data-touch-action={touchAction}
    >
      {children}
      {controls != null && (
        <div className="game-screen-content-panel-controls">{controls}</div>
      )}
    </div>
  )
}
