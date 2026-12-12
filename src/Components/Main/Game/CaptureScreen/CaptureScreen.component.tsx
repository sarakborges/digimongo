import type { FC } from 'react'

import { FaRotate } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import type { DigimonEncounter, DigimonSpecies } from '../../../../Types'
import { getDigimonCp } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import {
  useCaptureFailureFlow,
  useCaptureMinigame,
  useCaptureSuccess
} from '../../../../Helpers/Systems/Capture'
import { CaptureScreenArena } from '../CaptureScreenArena'
import { CaptureScreenFailureResult } from '../CaptureScreenFailureResult'
import { CaptureScreenHeader } from '../CaptureScreenHeader'
import { CaptureScreenInstructions } from '../CaptureScreenInstructions'

import './CaptureScreen.style.css'

type CaptureScreenProps = {
  encounter: DigimonEncounter
  species: DigimonSpecies
  isSavingCapture: boolean
  captureSaveError: boolean
  onSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
  onRetryCaptureSave: () => void
  onFlee: (encounterId: string) => void
  onExit: () => void
}

export const CaptureScreen: FC<CaptureScreenProps> = ({
  encounter,
  species,
  isSavingCapture,
  captureSaveError,
  onSuccess,
  onRetryCaptureSave,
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
    onSuccess,
  })

  const isPersisting = minigame.status === 'success'
  const captureScreenClassName = [
    'capture-screen',
    `capture-screen-${minigame.status}`,
    'game-screen-surface'
  ].join(' ')

  return (
    <section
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
        image={species.image}
        onPointerDown={minigame.handleArenaPointerDown}
      />
      <CaptureScreenInstructions />
      {isPersisting && isSavingCapture && (
        <div className="capture-screen-save-state" role="status">
          <span className="capture-screen-spinner" aria-hidden="true" />
          <span>{getTexts('GAME_CAPTURE_SAVING')}</span>
        </div>
      )}
      {isPersisting && captureSaveError && !isSavingCapture && (
        <div className="capture-screen-save-error" role="alert">
          <p>{getTexts('GAME_CAPTURE_SAVE_ERROR')}</p>
          <Button
            type="button"
            className="capture-screen-retry-button"
            aria-label={getTexts('GAME_CAPTURE_RETRY')}
            title={getTexts('GAME_CAPTURE_RETRY')}
            onClick={onRetryCaptureSave}
          >
            <FaRotate aria-hidden="true" />
          </Button>
        </div>
      )}
      {minigame.status === 'failed' && failure.failureTransitionComplete && (
        <CaptureScreenFailureResult
          resultRef={failure.resultRef}
          messageRef={failure.messageRef}
          actionRef={failure.actionRef}
          onExit={onExit}
        />
      )}
    </section>
  )
}
