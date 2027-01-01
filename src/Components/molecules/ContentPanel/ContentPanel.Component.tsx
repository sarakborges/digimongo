import '@/Components/molecules/ContentPanel/ContentPanel.Style.css'
import type { ContentPanelProps } from '@/Components/molecules/ContentPanel/ContentPanel.Type'
import '@/Components/molecules/ContentPanel/ContentPanelMotion.Style.css'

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
