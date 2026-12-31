import '@/Components/Main/Game/GameScreenLayout/GameScreenLayout.style.css'
import type { GameScreenLayoutProps } from '@/Components/Main/Game/GameScreenLayout/GameScreenLayout.type'
import '@/Components/Main/Game/GameScreenLayout/GameScreenLayoutMotion.style.css'
import '@/Components/Main/Game/GameScreenLayout/GameScreenLayoutVariants.style.css'
import { MainScreenBackdrop } from '@/Components/Main/MainScreenBackdrop'

export function GameScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  ...attributes
}: GameScreenLayoutProps) {
  return (
    <section {...attributes} className="game-screen-layout">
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
