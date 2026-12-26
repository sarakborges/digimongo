import type { GameScreenLayoutProps } from './GameScreenLayout.type'
import { MainScreenBackdrop } from '../../MainScreenBackdrop'

import './GameScreenLayout.style.css'
import './GameScreenLayoutMotion.style.css'

export function GameScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  controlsAlignment = 'end',
  enterAnimation,
  ...attributes
}: GameScreenLayoutProps) {
  return (
    <section
      {...attributes}
      className="game-screen-layout"
      data-controls-alignment={controlsAlignment}
      data-enter-animation={enterAnimation}
    >
      <MainScreenBackdrop />
      {tabs != null && <div className="game-screen-layout-tabs">{tabs}</div>}
      <div className="game-screen-layout-content">{children}</div>
      {controls != null && (
        <div className="game-screen-layout-controls">{controls}</div>
      )}
      {closeButton != null && (
        <div className="game-screen-layout-header-controls">{closeButton}</div>
      )}
    </section>
  )
}
