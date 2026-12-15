import { Fragment, useRef } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import './GameTabs.style.css'

export type GameTabOption<T extends string> = {
  value: T
  label: string
  subtitle?: string
}

type GameTabsProps<T extends string> = {
  activeTab: T
  tabs: GameTabOption<T>[]
  ariaLabel: string
  onChange: (tab: T) => void
}

export function GameTabs<T extends string>({
  activeTab,
  tabs,
  ariaLabel,
  onChange
}: GameTabsProps<T>) {
  const tabsRef = useRef<HTMLElement | null>(null)
  useGameTabsSwipe({
    activeTab,
    tabValues: tabs.map((tab) => tab.value),
    onChange,
    elementRef: tabsRef
  })

  return (
    <nav
      ref={tabsRef}
      className="game-tabs"
      role="tablist"
      aria-label={ariaLabel}
    >
      {tabs.map((tab, index) => (
        <Fragment key={tab.value}>
          <Button
            type="button"
            role="tab"
            aria-selected={activeTab === tab.value}
            className={
              activeTab === tab.value ? 'game-tab game-tab-active' : 'game-tab'
            }
            onClick={() => onChange(tab.value)}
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
