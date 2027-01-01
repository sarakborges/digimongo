import '@/Components/templates/ScreenLayout/ScreenLayout.Style.css'
import type { ScreenLayoutProps } from '@/Components/templates/ScreenLayout/ScreenLayout.Type'
import '@/Components/templates/ScreenLayout/ScreenLayoutMotion.Style.css'
import '@/Components/templates/ScreenLayout/ScreenLayoutVariants.Style.css'
import { ScreenBackdrop } from '@/Components/atoms/ScreenBackdrop/Index'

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
