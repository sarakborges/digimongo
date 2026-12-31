import '@/Components/Main/Game/ScreenLayout/ScreenLayout.style.css'
import type { ScreenLayoutProps } from '@/Components/Main/Game/ScreenLayout/ScreenLayout.type'
import '@/Components/Main/Game/ScreenLayout/ScreenLayoutMotion.style.css'
import '@/Components/Main/Game/ScreenLayout/ScreenLayoutVariants.style.css'
import { ScreenBackdrop } from '@/Components/atoms/ScreenBackdrop'

export function ScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  ...attributes
}: ScreenLayoutProps) {
  return (
    <section {...attributes} className="screen-layout">
      <ScreenBackdrop />
      {tabs != null && <div className="screen-layout-tabs">{tabs}</div>}
      <div className="screen-layout-content">{children}</div>
      {controls != null && (
        <div className="screen-layout-controls">{controls}</div>
      )}
      {closeButton != null && (
        <div className="screen-layout-header-controls">{closeButton}</div>
      )}
    </section>
  )
}
