import type { ScreenLayoutProps } from './ScreenLayout.Type'

import { ScreenBackdrop } from '@/Components/Atoms/ScreenBackdrop/Index'

import './ScreenLayout.Style.css'
import './ScreenLayoutMotion.Style.css'
import './ScreenLayoutVariants.Style.css'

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
