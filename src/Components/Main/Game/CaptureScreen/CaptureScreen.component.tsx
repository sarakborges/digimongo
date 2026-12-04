import { useEffect, useRef, useState, type FC } from 'react'
import { FiX } from 'react-icons/fi'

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
    successfulClicks,
    status,
    handleArenaPointerDown
  } = useCaptureMinigame(species.capture)

  useEffect(() => {
    if (status !== 'success' || successHandledRef.current) {
      return
    }

    successHandledRef.current = true

    onSuccess(encounter)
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
          title="Abandon capture"
          onClick={onExit}
        >
          <FiX aria-hidden="true" />
        </Button>

        <div className="capture-screen-identity">
          <h1 className="capture-screen-name">{encounter.name}</h1>
          <span className="capture-screen-cp">(CP {encounter.cp})</span>
        </div>
      </header>

      <div className="capture-screen-status">
        <div className="capture-screen-progress-heading">
          <p className="capture-screen-progress-title">CAPTURE PROGRESS</p>
          <span className="capture-screen-click-count">
            {successfulClicks} / {species.capture.clicksRequired} CLICKS
          </span>
        </div>

        <div className="capture-screen-risk">
          <span>MISSES {missedClicks}</span>
          <span>ESCAPE RISK {Math.round(escapeChance * 100)}%</span>
        </div>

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
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="capture-screen-instruction">
          <span>Click or tap the Digimon to capture its data.</span>
          <span>Missed clicks may cause it to flee.</span>
        </p>
      </div>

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
          onAnimationEnd={(event) => {
            if (event.animationName === 'capture-digimon-run-away') {
              setFailureTransitionComplete(true)
            }
          }}
          aria-hidden="true"
        >
          <img src={species.image} alt="" draggable={false} />
        </div>
      </div>

      {status === 'failed' && failureTransitionComplete && (
        <div className="capture-screen-result capture-screen-result-failed">
          <div className="capture-screen-failure-message">
            <h2>THE DIGIMON RAN AWAY</h2>
            <p>It got away before you could capture it.</p>
          </div>

          <Button type="button" onClick={onExit}>
            RETURN TO MAP
          </Button>
        </div>
      )}
    </section>
  )
}
