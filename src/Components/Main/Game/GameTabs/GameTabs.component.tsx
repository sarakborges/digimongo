import { Fragment } from 'react'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/GameTabs/GameTabs.style.css'
import type { GameTabsProps } from '@/Components/Main/Game/GameTabs/GameTabs.type'

export function GameTabs<Value extends string>({
  activeTab,
  tabs,
  ariaLabel,
  size = 'default',
  onChange,
  onTabSelect
}: GameTabsProps<Value>) {
  return (
    <nav
      className="game-tabs"
      role="tablist"
      aria-label={ariaLabel}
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
              onTabSelect?.(tab.value)
            }}
          >
            <span className="game-tab-title">{tab.label}</span>
            {tab.subtitle && (
              <span className="game-tab-subtitle">{tab.subtitle}</span>
            )}
          </Button>
          {index < tabs.length - 1 && (
            <span className="game-tabs-separator" aria-hidden="true" />
          )}
        </Fragment>
      ))}
    </nav>
  )
}
