import { Fragment } from 'react'

import { Button } from '@/DesignSystem/Button'

import '@/Components/molecules/TabBar/TabBar.style.css'
import type { TabBarProps } from '@/Components/molecules/TabBar/TabBar.type'

export function TabBar<Value extends string>({
  activeTab,
  tabs,
  ariaLabel,
  size = 'default',
  onChange
}: TabBarProps<Value>) {
  const accessibleLabel =
    ariaLabel ?? tabs.map(({ label }) => label).join(', ')

  return (
    <nav
      className="tab-bar"
      role="tablist"
      aria-label={accessibleLabel}
      data-size={size}
    >
      {tabs.map((tab, index) => (
        <Fragment key={tab.value}>
          <Button
            type="button"
            variant="tab"
            role="tab"
            data-active={activeTab === tab.value}
            aria-selected={activeTab === tab.value}
            onClick={() => {
              onChange(tab.value)
              tab.onSelect?.(tab.value)
            }}
          >
            <span className="tab-bar-title">{tab.label}</span>
            {tab.subtitle && (
              <span className="tab-bar-subtitle">{tab.subtitle}</span>
            )}
          </Button>
          {index < tabs.length - 1 && (
            <span className="tab-bar-separator" aria-hidden="true" />
          )}
        </Fragment>
      ))}
    </nav>
  )
}
