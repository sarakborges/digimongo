import '@/Components/molecules/ContentPanel/ContentPanel.style.css'
import type { ContentPanelProps } from '@/Components/molecules/ContentPanel/ContentPanel.type'
import '@/Components/molecules/ContentPanel/ContentPanelMotion.style.css'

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
