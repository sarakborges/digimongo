import { useMemo } from 'react'
import type { FC } from 'react'

import { getDigimonCp } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'
import {
  getCaptureSettingsForStage,
  useCaptureFailureFlow,
  useCaptureMinigame,
  useCaptureSuccess
} from '@/Helpers/Systems/Capture'

import '@/Components/pages/CaptureScreen/CaptureScreen.Style.css'
import type { CaptureScreenProps } from '@/Components/pages/CaptureScreen/CaptureScreen.Type'
import { CaptureArena } from '@/Components/organisms/CaptureArena/Index'
import { CaptureFailureResult } from '@/Components/organisms/CaptureFailureResult/Index'
import { CaptureHeader } from '@/Components/molecules/CaptureHeader/Index'
import { CaptureInstructions } from '@/Components/molecules/CaptureInstructions/Index'
import { ScreenLayout } from '@/Components/templates/ScreenLayout/Index'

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
    <ScreenLayout
      data-layer="overlay"
      data-capture-screen
      data-enter-animation="slide-up"
      data-capture-status={minigame.status}
      aria-label={getTexts('GAME_CAPTURE_SCREEN_LABEL', {
        '{{NAME}}': encounter.name
      })}
    >
      <CaptureHeader
        name={encounter.name}
        cp={getDigimonCp(species, encounter)}
        showExit={minigame.status !== 'failed' && !isPersisting}
        onExit={onExit}
      />
      <div className="capture-screen-arena-content">
        <CaptureArena
          arenaRef={minigame.arenaRef}
          targetRef={minigame.targetRef}
          feedback={minigame.feedback}
          species={species}
          onPointerDown={minigame.handleArenaPointerDown}
        />
        <CaptureInstructions />
      </div>
      {minigame.status === 'failed' && failure.failureTransitionComplete && (
        <CaptureFailureResult
          status={
            failure.isSavingDismissal
              ? 'saving'
              : failure.dismissSaveError
                ? 'error'
                : 'idle'
          }
          onRetryDismissal={failure.retryFlee}
          onExit={onExit}
        />
      )}
    </ScreenLayout>
  )
}
