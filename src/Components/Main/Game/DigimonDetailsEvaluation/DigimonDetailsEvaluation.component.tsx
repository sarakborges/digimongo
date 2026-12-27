import type { CSSProperties } from 'react'

import { FaStar } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluation.style.css'
import type { DigimonDetailsEvaluationProps } from '@/Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluation.type'
import '@/Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluationBars.style.css'

export function DigimonDetailsEvaluation({
  titleId,
  appraisalStars,
  ivs
}: DigimonDetailsEvaluationProps) {
  return (
    <section className="digimon-details-screen-ivs" aria-labelledby={titleId}>
      <header data-slot="header">
        <h2 id={titleId} className="digimon-details-screen-card-title">
          {getTexts('DIGIMON_EVALUATION_LABEL')}
        </h2>
        <div
          className="digimon-details-screen-appraisal"
          role="img"
          aria-label={getTexts('GAME_DETAILS_IV_APPRAISAL_LABEL', {
            '{{COUNT}}': String(appraisalStars)
          })}
        >
          {Array.from({ length: 3 }, (_, index) => (
            <FaStar
              data-slot="appraisal-star"
              key={index}
              data-state={index < appraisalStars ? 'active' : 'inactive'}
              aria-hidden="true"
            />
          ))}
        </div>
      </header>
      <div className="digimon-details-screen-iv-list">
        {ivs.map((iv) => (
          <div className="digimon-details-screen-iv" key={iv.name}>
            <div className="digimon-details-screen-iv-heading">
              <span data-slot="stat-name">{iv.name}</span>
              <strong data-slot="stat-value">
                {iv.value}
                <small data-slot="stat-maximum">
                  {getTexts('DIGIMON_IV_MAXIMUM')}
                </small>
              </strong>
            </div>
            <div
              className="digimon-details-screen-iv-track"
              style={
                {
                  '--iv-progress': (iv.value / 15) * 100 + '%'
                } as CSSProperties
              }
              role="progressbar"
              aria-label={getTexts('GAME_DETAILS_IV_ARIA_LABEL', {
                '{{STAT}}': iv.name
              })}
              aria-valuemin={0}
              aria-valuemax={15}
              aria-valuenow={iv.value}
            >
              <span data-slot="track-fill" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
