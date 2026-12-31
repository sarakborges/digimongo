import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import { WorkInProgress } from '@/Components/atoms/WorkInProgress'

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
