import { useEffect, useRef, type FC } from 'react'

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
  const {
    arenaRef,
    targetRef,
    progress,
    successfulClicks,
    timeRemaining,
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

  const formattedTime = Math.ceil(timeRemaining).toString().padStart(2, '0')

  return (
    <section
      className={`capture-screen capture-screen-${status}`}
      aria-label={`Capture ${encounter.name}`}
    >
      <header className="capture-screen-header">
        <div className="capture-screen-identity">
          <h1 className="capture-screen-name">{encounter.name}</h1>
          <span className="capture-screen-cp">(CP {encounter.cp})</span>
        </div>

        <div className="capture-screen-timer">
          <span>TIME LEFT</span>
          <strong>{formattedTime}s</strong>
        </div>
      </header>

      <div className="capture-screen-status">
        <div className="capture-screen-progress-heading">
          <p className="capture-screen-progress-title">CAPTURE PROGRESS</p>
          <span className="capture-screen-click-count">
            {successfulClicks} / {species.capture.clicksRequired} CLICKS
          </span>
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
          Click or tap the Digimon to capture its data.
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
          aria-hidden="true"
        >
          <img src={species.image} alt="" draggable={false} />
        </div>
      </div>

      {status === 'failed' && (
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
