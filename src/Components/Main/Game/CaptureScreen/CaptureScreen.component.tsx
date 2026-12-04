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
  const progressFillRef = useRef<HTMLDivElement | null>(null)
  const feedbackRef = useRef<HTMLDivElement | null>(null)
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
    const progressFill = progressFillRef.current

    if (!progressFill) {
      return
    }

    const nextProgress = progress / 100
    const previousProgress = Number(progressFill.dataset.progress ?? 0)

    if (nextProgress === previousProgress) {
      return
    }

    progressFill.dataset.progress = String(nextProgress)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progressFill.style.transform = `scaleX(${nextProgress})`
      return
    }

    const animation = progressFill.animate(
      [
        { transform: `scaleX(${previousProgress})` },
        { transform: `scaleX(${nextProgress})` }
      ],
      {
        duration: 360,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'forwards'
      }
    )

    animation.onfinish = () => {
      progressFill.style.transform = `scaleX(${nextProgress})`
      animation.cancel()
    }

    return () => {
      animation.cancel()
    }
  }, [progress])

  useEffect(() => {
    const feedbackElement = feedbackRef.current

    if (!feedback || !feedbackElement) {
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const animation = feedbackElement.animate(
      [
        { opacity: 0 },
        { opacity: 1, offset: 0.18 },
        { opacity: 1, offset: 0.42 },
        { opacity: 0 }
      ],
      {
        duration: 320,
        easing: 'ease-out',
        fill: 'forwards'
      }
    )

    return () => {
      animation.cancel()
    }
  }, [feedback])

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
          ref={feedbackRef}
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
            ref={progressFillRef}
            className="capture-screen-progress-value"
            data-progress="0"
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
