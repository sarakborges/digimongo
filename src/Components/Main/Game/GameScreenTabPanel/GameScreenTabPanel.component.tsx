import type { HTMLAttributes } from 'react'

import './GameScreenTabPanel.style.css'

type GameScreenTabPanelProps = HTMLAttributes<HTMLDivElement>

export function GameScreenTabPanel({
  children,
  className,
  ...attributes
}: GameScreenTabPanelProps) {
  return (
    <div
      {...attributes}
      className={['game-screen-tab-panel', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}
