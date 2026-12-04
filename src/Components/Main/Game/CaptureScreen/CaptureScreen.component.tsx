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
    timeRemaining,
    status,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd
  } = useCaptureMinigame(species.capture)

  useEffect(() => {
    if (status !== 'success' || successHandledRef.current) {
      return
    }

    successHandledRef.current = true

    const timeout = window.setTimeout(() => {
      onSuccess(encounter)
    }, 520)

    return () => window.clearTimeout(timeout)
  }, [encounter, onSuccess, status])

  const formattedTime = Math.ceil(timeRemaining).toString().padStart(2, '0')

  return (
    <section
      className={`capture-screen capture-screen-${status}`}
      aria-label={`Capture ${encounter.name}`}
    >
      <header className="capture-screen-header">
        <div className="capture-screen-identity">
          <p className="capture-screen-eyebrow">WILD DATA SIGNATURE</p>
          <h1 className="capture-screen-name">{encounter.name}</h1>
        </div>

        <p className="capture-screen-cp">
          <span>CP</span>
          {encounter.cp}
        </p>
      </header>

      <div className="capture-screen-status">
        <div className="capture-screen-timer">
          <span>TIME LEFT</span>
          <strong>{formattedTime}s</strong>
        </div>

        <div
          className="capture-screen-progress"
          role="progressbar"
          aria-label="Capture synchronization"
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
          Hold your finger or mouse on the Digimon to capture its data.
        </p>
      </div>

      <div ref={arenaRef} className="capture-screen-arena">
        <div className="capture-screen-arena-grid" aria-hidden="true" />

        <button
          ref={targetRef}
          type="button"
          className="capture-screen-target"
          style={{
            width: `${species.capture.hitboxWidth}px`,
            height: `${species.capture.hitboxHeight}px`
          }}
          aria-label={`Hold to capture ${encounter.name}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onLostPointerCapture={handlePointerEnd}
          disabled={status !== 'active'}
        >
          <img src={species.image} alt={species.name} draggable={false} />
        </button>
      </div>

      {status === 'success' && (
        <div
          className="capture-screen-result capture-screen-result-success"
          aria-hidden="true"
        />
      )}

      {status === 'failed' && (
        <div className="capture-screen-result capture-screen-result-failed">
          <div className="capture-screen-failure-message">
            <p className="capture-screen-eyebrow">SYNCHRONIZATION LOST</p>
            <h2>TIME&apos;S UP</h2>
            <p>The Digimon data remains unstable. Try again.</p>
          </div>

          <Button type="button" onClick={onExit}>
            RETURN TO MAP
          </Button>
        </div>
      )}
    </section>
  )
}
