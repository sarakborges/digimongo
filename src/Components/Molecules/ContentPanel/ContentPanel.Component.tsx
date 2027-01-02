import type { ContentPanelProps } from './ContentPanel.Type'

import './ContentPanel.Style.css'
import './ContentPanelMotion.Style.css'

export function ContentPanel({
  children,
  enterAnimation,
  controls,
  controlsPlacement,
  touchAction,
  variant,
  ...attributes
}: ContentPanelProps) {
  return (
    <div
      {...attributes}
      className="game-screen-content-panel"
      data-enter-animation={enterAnimation}
      data-controls-placement={controlsPlacement}
      data-touch-action={touchAction}
      data-variant={variant}
    >
      {children}
      {controls != null && (
        <div className="game-screen-content-panel-controls">{controls}</div>
      )}
    </div>
  )
}
