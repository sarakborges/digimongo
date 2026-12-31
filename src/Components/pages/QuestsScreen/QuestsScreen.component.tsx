import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigation } from '@/Helpers/Systems/Navigation'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import { WorkInProgress } from '@/Components/atoms/WorkInProgress'
import type { QuestsScreenProps } from '@/Components/pages/QuestsScreen/QuestsScreen.type'

export const QuestsScreen: FC<QuestsScreenProps> = ({
  showIntroduction,
  onDismissIntroduction
}) => {
  const navigation = useGameNavigation()

  return (
    <ScreenLayout
      data-layer="modal"
      data-touch-action="manipulation"
      data-enter-animation="fade"
      aria-label={getTexts('GAME_QUESTS_TITLE')}
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_CLOSE_MENU')}
          onClick={navigation.handleReturnToMap}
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
          onContinue={onDismissIntroduction}
        />
      )}
    </ScreenLayout>
  )
}
