import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button'
import { AsyncOperationFeedback } from '@/Components/Global/AsyncOperationFeedback'
import { CaptureRewardsList } from '@/Components/Main/Game/CaptureRewardsList'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import type { CaptureSuccessScreenProps } from '@/Components/Main/Game/CaptureSuccessScreen/CaptureSuccessScreen.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/CaptureSuccessScreen/CaptureSuccessScreen.style.css'

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  species,
  rewards,
  saveError,
  onRetry,
  onViewDigimon,
  onReturnToMap
}) => (
  <GameScreenLayout
    layer="dialog"
    insets="dialog"
    contentAlignment="center"
    role="dialog"
    aria-modal="true"
    aria-label={saveError ?? getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
  >
    <GameScreenContentPanel variant="capture-success">
      {!saveError && (
        <>
          <p
            id="capture-success-screen-title"
            className="capture-success-screen-result"
          >
            {getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
          </p>
          <CaptureRewardsList species={species} rewards={rewards} />
        </>
      )}
      <AsyncOperationFeedback
        isSaving={false}
        errorMessage={saveError}
        retryLabel={getTexts('GAME_CAPTURE_RETRY')}
        onRetry={onRetry}
      />
      <div className="capture-success-screen-actions">
        {!saveError && (
          <Button autoFocus type="button" fullWidth onClick={onViewDigimon}>
            {getTexts('UI_VIEW_DIGIMON')}
          </Button>
        )}
        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={onReturnToMap}
        >
          {getTexts('UI_RETURN_TO_MAP')}
        </Button>
      </div>
    </GameScreenContentPanel>
  </GameScreenLayout>
)
