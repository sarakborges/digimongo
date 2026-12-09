import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

export type ResearchTab = 'compose' | 'patterns'

type ResearchScreenTabsProps = {
  activeTab: ResearchTab
  onChange: (tab: ResearchTab) => void
}

export function ResearchScreenTabs({
  activeTab,
  onChange
}: ResearchScreenTabsProps) {
  return (
    <nav
      className="player-profile-tabs research-screen-tabs"
      role="tablist"
      aria-label={getTexts('GAME_RESEARCH_TABS_LABEL')}
    >
      <Button
        type="button"
        role="tab"
        className={
          activeTab === 'compose'
            ? 'player-profile-tab player-profile-tab-active'
            : 'player-profile-tab'
        }
        aria-selected={activeTab === 'compose'}
        onClick={() => onChange('compose')}
      >
        {getTexts('GAME_RESEARCH_COMPOSE')}
      </Button>
      <span className="player-profile-tabs-separator" aria-hidden="true" />
      <Button
        type="button"
        role="tab"
        className={
          activeTab === 'patterns'
            ? 'player-profile-tab player-profile-tab-active'
            : 'player-profile-tab'
        }
        aria-selected={activeTab === 'patterns'}
        onClick={() => onChange('patterns')}
      >
        {getTexts('GAME_RESEARCH_PATTERNS')}
      </Button>
    </nav>
  )
}
