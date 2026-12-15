import { type FC, useState } from 'react'

import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { GameTabsCarousel } from '../GameTabsCarousel'
import { GameWorkInProgress } from '../GameWorkInProgress'

import { getTexts } from '../../../../Helpers/Language'

import './ResearchScreen.style.css'

type ResearchTab = 'compose' | 'patterns'

type ResearchScreenProps = {
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onBack: () => void
}

export const ResearchScreen: FC<ResearchScreenProps> = ({
  showIntroduction,
  onDismissIntroduction,
  onBack
}) => {
  const [activeTab, setActiveTab] = useState<ResearchTab>('compose')
  const tabs: GameTabOption<ResearchTab>[] = [
    { value: 'compose', label: getTexts('GAME_RESEARCH_COMPOSE') },
    { value: 'patterns', label: getTexts('GAME_RESEARCH_PATTERNS') }
  ]

  return (
    <section
      className="research-screen game-screen-surface"
      aria-label={getTexts('GAME_RESEARCH_TITLE')}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_RESEARCH_TABS_LABEL')}
        onChange={setActiveTab}
      />
      <GameTabsCarousel
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_RESEARCH_TABS_LABEL')}
        onChange={setActiveTab}
        pageClassName="research-screen-content game-screen-tab-panel"
        content={{
          compose: <GameWorkInProgress />,
          patterns: <GameWorkInProgress />
        }}
      />
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onBack}
      />
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_RESEARCH_INTRODUCTION_TITLE')}
          description={getTexts('GAME_RESEARCH_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </section>
  )
}
