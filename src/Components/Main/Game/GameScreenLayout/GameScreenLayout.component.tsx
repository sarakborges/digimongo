import type { GameScreenLayoutProps } from './GameScreenLayout.type'

import './GameScreenLayout.style.css'

export function GameScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  ...attributes
}: GameScreenLayoutProps) {
  return (
    <section {...attributes} className="game-screen-layout">
      {tabs != null && <div className="game-screen-layout-tabs">{tabs}</div>}
      <div className="game-screen-layout-content">{children}</div>
      {controls != null && (
        <div className="game-screen-layout-controls">{controls}</div>
      )}
      {closeButton != null && (
        <div className="game-screen-layout-header-controls">
          {closeButton}
        </div>
      )}
    </section>
  )
}
