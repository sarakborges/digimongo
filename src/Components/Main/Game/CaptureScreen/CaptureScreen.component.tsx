import type { FC } from 'react'

import type { DigimonEncounter, DigimonSpecies } from '../../../../Types'
import { CaptureScreenArena } from '../CaptureScreenArena'
import { CaptureScreenFailureResult } from '../CaptureScreenFailureResult'
import { CaptureScreenHeader } from '../CaptureScreenHeader'
import { CaptureScreenInstructions } from '../CaptureScreenInstructions'
import { GameScreenLayout } from '../GameScreenLayout'

import { getDigimonCp } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import {
  useCaptureFailureFlow,
  useCaptureMinigame,
  useCaptureSuccess
} from '../../../../Helpers/Systems/Capture'

import './CaptureScreen.style.css'

type CaptureScreenProps = {
  encounter: DigimonEncounter
  species: DigimonSpecies
  onSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
  onFlee: (encounterId: string) => Promise<boolean>
  onExit: () => void
}

export const CaptureScreen: FC<CaptureScreenProps> = ({
  encounter,
  species,
  onSuccess,
  onFlee,
  onExit
}) => {
  const minigame = useCaptureMinigame(species.capture)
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
  const captureScreenClassName = [
    'capture-screen',
    `capture-screen-${minigame.status}`,
    'game-screen-surface'
  ].join(' ')

  return (
    <GameScreenLayout
      className={captureScreenClassName}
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
