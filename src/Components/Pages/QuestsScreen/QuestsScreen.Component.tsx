import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { WorkInProgress } from '@/Components/Atoms/WorkInProgress/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { FirstVisitIntroductionModal } from '@/Components/Organisms/FirstVisitIntroductionModal/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export function QuestsScreen() {
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const { profile, markPageSeen } = usePlayerProfile()
  const showIntroduction = !profile?.seenPages.includes('quests')

  return (
    <ScreenLayout
      data-layer="modal"
      data-touch-action="manipulation"
      data-enter-animation="fade"
      aria-label={getTexts('GAME_QUESTS_TITLE')}
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_CLOSE_MENU')}
          onClick={handleReturnToMap}
        />
      }
    >
      <ContentPanel>
        <WorkInProgress />
      </ContentPanel>
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_QUESTS_INTRODUCTION_TITLE')}
          description={getTexts('GAME_QUESTS_INTRODUCTION_DESCRIPTION')}
          onContinue={() => {
            void markPageSeen('quests')
          }}
        />
      )}
    </ScreenLayout>
  )
}
