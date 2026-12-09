import type { DigimonSpecies } from '../../../../Types'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaCaptureProfile.style.css'

type DigitalEncyclopediaCaptureProfileProps = {
  capture: DigimonSpecies['capture']
}

export function DigitalEncyclopediaCaptureProfile({
  capture
}: DigitalEncyclopediaCaptureProfileProps) {
  return (
    <section className="digital-encyclopedia-screen-section">
      <h2>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_PROFILE_LABEL')}</h2>
      <div className="digital-encyclopedia-screen-capture">
        <div>
          <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_CLICKS_LABEL')}</span>
          <strong>{capture.clicksRequired}</strong>
        </div>
        <div>
          <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_MISS_ESCAPE_LABEL')}</span>
          <strong>{Math.round(capture.missEscapeChanceIncrease * 100)}%</strong>
        </div>
        <div>
          <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_MOVEMENT_LABEL')}</span>
          <strong>{capture.movementPattern}</strong>
        </div>
        <div>
          <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_SPEED_LABEL')}</span>
          <strong>{capture.movementSpeed}</strong>
        </div>
        <div>
          <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_HITBOX_LABEL')}</span>
          <strong>
            {capture.hitboxWidth} × {capture.hitboxHeight}
          </strong>
        </div>
        {capture.movementSpeedRange && (
          <div>
            <span>
              {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_SPEED_RANGE_LABEL')}
            </span>
            <strong>
              {capture.movementSpeedRange.min}–{capture.movementSpeedRange.max}
            </strong>
          </div>
        )}
        {capture.movementFrequency !== undefined && (
          <div>
            <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_FREQUENCY_LABEL')}</span>
            <strong>{capture.movementFrequency}</strong>
          </div>
        )}
        {capture.movementPauseDuration && (
          <div>
            <span>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_PAUSE_LABEL')}</span>
            <strong>
              {capture.movementPauseDuration.min}–
              {capture.movementPauseDuration.max}
            </strong>
          </div>
        )}
      </div>
    </section>
  )
}
