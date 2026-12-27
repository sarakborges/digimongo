import { useMemo } from 'react'
import type { FC } from 'react'

import { getDigimonCp } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'
import {
  useCaptureFailureFlow,
  getCaptureSettingsForStage,
  useCaptureMinigame,
  useCaptureSuccess
} from '@/Helpers/Systems/Capture'

import '@/Components/Main/Game/CaptureScreen/CaptureScreen.style.css'
import type { CaptureScreenProps } from '@/Components/Main/Game/CaptureScreen/CaptureScreen.type'
import { CaptureScreenArena } from '@/Components/Main/Game/CaptureScreenArena'
import { CaptureScreenFailureResult } from '@/Components/Main/Game/CaptureScreenFailureResult'
import { CaptureScreenHeader } from '@/Components/Main/Game/CaptureScreenHeader'
import { CaptureScreenInstructions } from '@/Components/Main/Game/CaptureScreenInstructions'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'

export const CaptureScreen: FC<CaptureScreenProps> = ({
  encounter,
  species,
  onSuccess,
  onFlee,
  onExit
}) => {
  const captureSettings = useMemo(
    () => getCaptureSettingsForStage(species.capture, species.stage),
    [species.capture, species.stage]
  )
  const minigame = useCaptureMinigame(captureSettings)
  const failure = useCaptureFailureFlow({
    encounterId: encounter.id,
    status: minigame.status,
    targetRef: minigame.targetRef,
    onFlee
  })
  useCaptureSuccess({
    encounter,
    status: minigame.status,
    noErrors: minigame.noErrors,
    onSuccess
  })

  const isPersisting = minigame.status === 'success'
  return (
    <GameScreenLayout
      layer="overlay"
      data-capture-screen
      enterAnimation="slide-up"
      data-capture-status={minigame.status}
      aria-label={getTexts('GAME_CAPTURE_SCREEN_LABEL', {
        '{{NAME}}': encounter.name
      })}
    >
      <CaptureScreenHeader
        name={encounter.name}
        cp={getDigimonCp(species, encounter)}
        showExit={minigame.status !== 'failed' && !isPersisting}
        onExit={onExit}
      />
      <div className="capture-screen-arena-content">
        <CaptureScreenArena
          arenaRef={minigame.arenaRef}
          targetRef={minigame.targetRef}
          feedback={minigame.feedback}
          hitboxWidth={species.capture.hitboxWidth}
          hitboxHeight={species.capture.hitboxHeight}
          movementPatterns={species.capture.movementPatterns}
          image={species.image}
          onPointerDown={minigame.handleArenaPointerDown}
        />
        <CaptureScreenInstructions />
      </div>
      {minigame.status === 'failed' && failure.failureTransitionComplete && (
        <CaptureScreenFailureResult
          resultRef={failure.resultRef}
          messageRef={failure.messageRef}
          actionRef={failure.actionRef}
          isSavingDismissal={failure.isSavingDismissal}
          dismissSaveError={failure.dismissSaveError}
          onRetryDismissal={failure.retryFlee}
          onExit={onExit}
        />
      )}
    </GameScreenLayout>
  )
}
