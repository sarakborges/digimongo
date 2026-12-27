import { MainScreenBackdrop } from '@/Components/Main/MainScreenBackdrop'
import type { GameScreenLayoutProps } from '@/Components/Main/Game/GameScreenLayout/GameScreenLayout.type'

import '@/Components/Main/Game/GameScreenLayout/GameScreenLayout.style.css'
import '@/Components/Main/Game/GameScreenLayout/GameScreenLayoutMotion.style.css'
import '@/Components/Main/Game/GameScreenLayout/GameScreenLayoutVariants.style.css'

export function GameScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  controlsAlignment = 'end',
  controlsPlacement = 'flow',
  controlsPadding,
  enterAnimation,
  exitAnimation,
  isExiting,
  alignItems,
  contentAlignment,
  contentGap,
  insets,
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
      data-controls-padding={controlsPadding}
      data-enter-animation={enterAnimation}
      data-exit-animation={exitAnimation}
      data-exiting={isExiting ? 'true' : undefined}
      data-align-items={alignItems}
      data-content-alignment={contentAlignment}
      data-content-gap={contentGap}
      data-insets={insets}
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
