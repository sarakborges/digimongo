import { useMemo } from 'react'
import type { FC } from 'react'

import type { CaptureScreenProps } from './CaptureScreen.Type'

import { getDigimonCp } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'
import {
  getCaptureSettingsForStage,
  useCaptureFailureFlow,
  useCaptureMinigame,
  useCaptureSuccess
} from '@/Helpers/Systems/Capture/Index'

import { CaptureHeader } from '@/Components/Molecules/CaptureHeader/Index'
import { CaptureInstructions } from '@/Components/Molecules/CaptureInstructions/Index'
import { CaptureArena } from '@/Components/Organisms/CaptureArena/Index'
import { CaptureFailureResult } from '@/Components/Organisms/CaptureFailureResult/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

import './CaptureScreen.Style.css'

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
