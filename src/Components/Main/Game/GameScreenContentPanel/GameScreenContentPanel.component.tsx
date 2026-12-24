import type { GameScreenContentPanelProps } from './GameScreenContentPanel.type'

import './GameScreenContentPanel.style.css'

export function GameScreenContentPanel({
  children,
  className,
  animation,
  ...attributes
}: GameScreenContentPanelProps) {
  const panelClassName = className
    ? 'game-screen-content-panel ' + className
    : 'game-screen-content-panel'

  return (
    <div
      {...attributes}
      className={panelClassName}
      data-animation={animation}
    >
      {children}
    </div>
  )
}
