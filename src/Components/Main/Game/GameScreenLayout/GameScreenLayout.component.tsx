import { MainScreenBackdrop } from '../../MainScreenBackdrop'
import type { GameScreenLayoutProps } from './GameScreenLayout.type'

import './GameScreenLayout.style.css'
import './GameScreenLayoutMotion.style.css'
import './GameScreenLayoutVariants.style.css'

export function GameScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  controlsAlignment = 'end',
  controlsPlacement = 'flow',
  enterAnimation,
  layer,
  spacing,
  topPadding,
  touchAction,
  ...attributes
}: GameScreenLayoutProps) {
  return (
    <section
      {...attributes}
      className="game-screen-layout"
      data-controls-alignment={controlsAlignment}
      data-controls-placement={controlsPlacement}
      data-enter-animation={enterAnimation}
      data-layer={layer}
      data-spacing={spacing}
      data-top-padding={topPadding}
      data-touch-action={touchAction}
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
