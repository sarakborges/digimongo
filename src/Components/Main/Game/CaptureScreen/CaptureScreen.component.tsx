import { type FC, useEffect, useRef, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { DigimonEncounter, DigimonSpecies } from '../../../../Types'
import { FaPersonRunning } from 'react-icons/fa6'

import { getDigimonCp } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import { useCaptureMinigame } from '../../../../Helpers/Systems/Capture'

import { DigimonArtwork } from '../DigimonArtwork'

import './CaptureScreen.style.css'

type CaptureScreenProps = {
  encounter: DigimonEncounter
  species: DigimonSpecies
  onSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
  onFlee: (encounterId: string) => void
  onExit: () => void
}

export const CaptureScreen: FC<CaptureScreenProps> = ({
  encounter,
  species,
  onSuccess,
  onFlee,
  onExit
}) => {
  const successHandledRef = useRef(false)
  const resultRef = useRef<HTMLDivElement | null>(null)
  const failureMessageRef = useRef<HTMLDivElement | null>(null)
  const failureActionRef = useRef<HTMLDivElement | null>(null)
  const [failureTransitionComplete, setFailureTransitionComplete] =
    useState(false)
  const {
    arenaRef,
    targetRef,
    progress,
    feedback,
    noErrors,
    status,
    handleArenaPointerDown
  } = useCaptureMinigame(species.capture)
  const cp = getDigimonCp(species, encounter)

  useEffect(() => {
    if (status !== 'failed') {
      return
    }

    const target = targetRef.current

    if (!target) {
      onFlee(encounter.id)
      setFailureTransitionComplete(true)
      return
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    let effectActive = true

    const escapeAnimation = target.animate(
      [
        {
          opacity: 1,
          transform: 'translate(-50%, -50%) scale(1)'
        },
        {
          opacity: 0,
          transform:
            'translate(calc(-50% + 44px), calc(-50% - 24px)) scale(0.78)'
        }
      ],
      {
        duration: reducedMotion ? 320 : 760,
        easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        fill: 'forwards'
      }
    )

    escapeAnimation.finished
      .then(() => {
        if (effectActive) {
          onFlee(encounter.id)
          setFailureTransitionComplete(true)
        }
      })
      .catch(() => {
        // The animation is cancelled only when this screen unmounts.
      })

    return () => {
      effectActive = false
      escapeAnimation.cancel()
    }
  }, [encounter.id, onFlee, status, targetRef])

  useEffect(() => {
    if (!failureTransitionComplete) {
      return
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const duration = reducedMotion ? 260 : 560
    const animations: Animation[] = []

    const result = resultRef.current
    const message = failureMessageRef.current
    const action = failureActionRef.current

    if (result) {
      animations.push(
        result.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration,
          easing: 'ease-out',
          fill: 'both'
        })
      )
    }

    if (message) {
      animations.push(
        message.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          {
            duration: duration * 0.85,
            delay: duration * 0.08,
            easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
            fill: 'both'
          }
        )
      )
    }

    if (action) {
      animations.push(
        action.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          {
            duration: duration * 0.85,
            delay: duration * 0.2,
            easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
            fill: 'both'
          }
        )
      )
    }

    return () => {
      animations.forEach((animation) => animation.cancel())
    }
  }, [failureTransitionComplete])

  useEffect(() => {
    if (status !== 'success' || successHandledRef.current) {
      return
    }

    successHandledRef.current = true

    const timeout = window.setTimeout(() => {
      onSuccess(encounter, noErrors)
    }, 850)

    return () => window.clearTimeout(timeout)
  }, [encounter, noErrors, onSuccess, status])

  return (
    <section
      className={`capture-screen capture-screen-${status}`}
      aria-label={getTexts('GAME_CAPTURE_SCREEN_LABEL', {
        '{{NAME}}': encounter.name
      })}
    >
      {status !== 'failed' && (
        <Button
          type="button"
          className="game-control-button capture-screen-abandon-button"
          aria-label={getTexts('GAME_CAPTURE_ABANDON_LABEL')}
          title={getTexts('GAME_CAPTURE_ABANDON_TITLE')}
          onClick={onExit}
        >
          <FaPersonRunning aria-hidden="true" />
        </Button>
      )}

      <header className="capture-screen-header">
        <div className="capture-screen-identity">
          <h1 className="capture-screen-name">{encounter.name}</h1>
          <span className="game-cp">
            {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
          </span>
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
        aria-label={getTexts('GAME_CAPTURE_ARENA_LABEL')}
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
          <DigimonArtwork src={species.image} alt="" draggable={false} />
        </div>
      </div>

      <div className="capture-screen-status">
        <p className="capture-screen-progress-title">
          {getTexts('GAME_CAPTURE_PROGRESS_TITLE')}
        </p>

        <div
          className="capture-screen-progress"
          role="progressbar"
          aria-label={getTexts('GAME_CAPTURE_PROGRESS_LABEL')}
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
          <span>{getTexts('GAME_CAPTURE_INSTRUCTION_PRIMARY')}</span>
          <span>{getTexts('GAME_CAPTURE_INSTRUCTION_SECONDARY')}</span>
        </p>
      </div>

      {status === 'failed' && failureTransitionComplete && (
        <div
          ref={resultRef}
          className="capture-screen-result capture-screen-result-failed"
        >
          <div
            ref={failureMessageRef}
            className="capture-screen-failure-message"
          >
            <h2>{getTexts('GAME_CAPTURE_FAILURE_TITLE')}</h2>
            <p>{getTexts('GAME_CAPTURE_FAILURE_DESCRIPTION')}</p>
          </div>

          <div ref={failureActionRef}>
            <Button type="button" onClick={onExit}>
              {getTexts('UI_RETURN_TO_MAP')}
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
