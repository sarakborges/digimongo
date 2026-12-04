import { useEffect, useRef, type FC } from 'react'

import { Button } from '../DesignSystem/Button'

import { useCaptureMinigame } from '../../Helpers/Systems/Capture'

import type { DigimonEncounter, DigimonSpecies } from '../../Types'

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
    position,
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
    }, 850)

    return () => window.clearTimeout(timeout)
  }, [encounter, onSuccess, status])

  const formattedTime = Math.ceil(timeRemaining).toString().padStart(2, '0')

  return (
    <section
      className={`capture-screen capture-screen--${status}`}
      aria-label={`Capture ${encounter.name}`}
    >
      <header className="capture-screen__header">
        <div className="capture-screen__identity">
          <p className="capture-screen__eyebrow">WILD DATA SIGNATURE</p>
          <h1 className="capture-screen__name">{encounter.name}</h1>
        </div>

        <p className="capture-screen__cp">
          <span>CP</span>
          {encounter.cp}
        </p>
      </header>

      <div className="capture-screen__status">
        <div className="capture-screen__timer">
          <span>TIME LEFT</span>
          <strong>{formattedTime}s</strong>
        </div>

        <div
          className="capture-screen__progress"
          role="progressbar"
          aria-label="Capture synchronization"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="capture-screen__progress-value"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="capture-screen__instruction">
          Hold your finger or mouse on the Digimon to capture its data.
        </p>
      </div>

      <div ref={arenaRef} className="capture-screen__arena">
        <div className="capture-screen__arena-grid" aria-hidden="true" />

        <button
          ref={targetRef}
          type="button"
          className="capture-screen__target"
          style={{
            left: `${position}px`,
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
          className="capture-screen__result capture-screen__result--success"
          role="status"
          aria-live="assertive"
        >
          <strong>DATA CAUGHT!</strong>
        </div>
      )}

      {status === 'failed' && (
        <div className="capture-screen__result capture-screen__result--failed">
          <div className="capture-screen__failure-message">
            <p className="capture-screen__eyebrow">SYNCHRONIZATION LOST</p>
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
