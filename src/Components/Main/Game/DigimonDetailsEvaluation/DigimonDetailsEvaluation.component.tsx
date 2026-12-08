import type { CSSProperties } from 'react'

import { FaStar } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsEvaluation.style.css'
import './DigimonDetailsEvaluationBars.style.css'

type DigimonDetailsEvaluationProps = {
  titleId: string
  appraisalStars: number
  ivs: { name: string; value: number }[]
}

export function DigimonDetailsEvaluation({
  titleId,
  appraisalStars,
  ivs
}: DigimonDetailsEvaluationProps) {
  return (
    <section className="digimon-details-screen-ivs" aria-labelledby={titleId}>
      <header>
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
              key={index}
              className={
                index < appraisalStars
                  ? 'digimon-details-screen-appraisal-star-active'
                  : 'digimon-details-screen-appraisal-star-inactive'
              }
              aria-hidden="true"
            />
          ))}
        </div>
      </header>
      <div className="digimon-details-screen-iv-list">
        {ivs.map((iv) => (
          <div className="digimon-details-screen-iv" key={iv.name}>
            <div className="digimon-details-screen-iv-heading">
              <span>{iv.name}</span>
              <strong>
                {iv.value}
                <small>{getTexts('DIGIMON_IV_MAXIMUM')}</small>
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
              <span />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
