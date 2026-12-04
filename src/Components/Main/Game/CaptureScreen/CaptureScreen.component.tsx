import { useEffect, useRef, useState, type FC } from 'react'
import { FaPersonRunning } from 'react-icons/fa6'

import type { DigimonEncounter, DigimonSpecies } from '../../../../Types'

import { useCaptureMinigame } from '../../../../Helpers/Systems/Capture'

import { Button } from '../../../../DesignSystem/Button'

import './CaptureScreen.style.css'

type CaptureScreenProps = {
  encounter: DigimonEncounter
  species: DigimonSpecies
  onSuccess: (encounter: DigimonEncounter) => void
  onExit: () => void
}

export const CaptureScreen: FC<CaptureScreenProps> = ({
  encounter,
  species,
  onSuccess,
  onExit
}) => {
  const successHandledRef = useRef(false)
  const [failureTransitionComplete, setFailureTransitionComplete] =
    useState(false)
  const {
    arenaRef,
    targetRef,
    progress,
    feedback,
    status,
    handleArenaPointerDown
  } = useCaptureMinigame(species.capture)

  useEffect(() => {
    if (status !== 'failed') {
      return
    }

    const timeout = window.setTimeout(() => {
      setFailureTransitionComplete(true)
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800)

    return () => window.clearTimeout(timeout)
  }, [status])

  useEffect(() => {
    if (status !== 'success' || successHandledRef.current) {
      return
    }

    successHandledRef.current = true

    const timeout = window.setTimeout(() => {
      onSuccess(encounter)
    }, 850)

    return () => window.clearTimeout(timeout)
  }, [encounter, onSuccess, status])

  return (
    <section
      className={`capture-screen capture-screen-${status}`}
      aria-label={`Capture ${encounter.name}`}
    >
      <header className="capture-screen-header">
        <Button
          type="button"
          className="capture-screen-abandon"
          aria-label="Abandon capture and return to map"
          title="Run away and abandon capture"
          onClick={onExit}
        >
          <FaPersonRunning aria-hidden="true" />
        </Button>

        <div className="capture-screen-identity">
          <h1 className="capture-screen-name">{encounter.name}</h1>
          <span className="capture-screen-cp">(CP {encounter.cp})</span>
        </div>
      </header>

      {feedback && (
        <div
          key={feedback.id}
          className={`capture-screen-feedback capture-screen-feedback-${feedback.type}`}
          aria-hidden="true"
        />
      )}

      <div
        ref={arenaRef}
        className="capture-screen-arena"
        role="group"
        aria-label="Capture arena. Click or tap the Digimon. A missed click may let it escape."
        onPointerDown={handleArenaPointerDown}
      >
        <div className="capture-screen-arena-grid" aria-hidden="true" />

        <div
          ref={targetRef}
          className="capture-screen-target"
          style={{
            width: `${species.capture.hitboxWidth}px`,
            height: `${species.capture.hitboxHeight}px`
          }}
          aria-hidden="true"
        >
          <img src={species.image} alt="" draggable={false} />
        </div>
      </div>

      <div className="capture-screen-status">
        <p className="capture-screen-progress-title">CAPTURE PROGRESS</p>

        <div
          className="capture-screen-progress"
          role="progressbar"
          aria-label="Capture progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="capture-screen-progress-value"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <p className="capture-screen-instruction">
          <span>Click or tap the Digimon to capture its data.</span>
          <span>Missed clicks may cause it to flee.</span>
        </p>
      </div>
      {status === 'failed' && failureTransitionComplete && (
        <div className="capture-screen-result capture-screen-result-failed">
          <div className="capture-screen-failure-message">
            <h2>It ran away!</h2>
            <p>The Digimon fled before you could capture its data.</p>
          </div>

          <Button type="button" onClick={onExit}>
            RETURN TO MAP
          </Button>
        </div>
      )}
    </section>
  )
}
